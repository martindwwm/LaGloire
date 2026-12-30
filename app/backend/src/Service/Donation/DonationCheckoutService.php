<?php

declare(strict_types=1);

namespace App\Service\Donation;

use App\Entity\Donation;
use App\Entity\Member;
use App\Exception\ApiException;
use App\Repository\DonationRepository;
use App\Service\Currency\ChargeQuote;
use App\Service\Currency\CurrencyConverter;
use App\Service\Currency\SupportedCurrency;
use App\Service\Mail\BankTransferInstructionsMailer;
use App\Service\Payment\Stripe\CheckoutOrigin;
use App\Service\Payment\Stripe\StripeCheckoutGateway;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Log\LoggerInterface;
use Stripe\Exception\ApiErrorException;
use Symfony\Component\HttpFoundation\Response;

/**
 * Orchestration d'un don : enregistrement, conversion de devise et redirection vers Stripe Checkout.
 */
final class DonationCheckoutService
{
    /** Plafond Stripe : 8 chiffres en unités mineures. */
    private const MAX_MINOR_AMOUNT = 99_999_999;

    public function __construct(
        private readonly DonationRepository $donations,
        private readonly EntityManagerInterface $em,
        private readonly CurrencyConverter $converter,
        private readonly StripeCheckoutGateway $gateway,
        private readonly DonationPaymentSynchronizer $synchronizer,
        private readonly BankTransferInstructionsProvider $bankTransferProvider,
        private readonly BankTransferInstructionsMailer $bankTransferMailer,
        private readonly LoggerInterface $logger,
    ) {
    }

    public function quote(mixed $amount, mixed $currencyCode): ChargeQuote
    {
        $quote = $this->converter->quote($this->assertValidAmount($amount), $this->resolveCurrency($currencyCode));
        $this->assertChargeable($quote);

        return $quote;
    }

    /**
     * @param array<string, mixed> $payload
     * @return array<string, mixed> Reçu du don, avec `checkoutUrl` si un paiement en ligne est requis
     */
    public function submit(array $payload, ?Member $member): array
    {
        $this->assertValidAmount($payload['amount'] ?? null);
        $this->resolveCurrency($payload['currency'] ?? null);

        $donation = $this->donations->createDonation($payload, $member);

        if (!$donation->requiresOnlinePayment()) {
            $this->em->flush();

            return $this->finalizeBankTransfer($donation);
        }

        // Calculé avant tout flush : en cas d'échec (taux indisponible, montant hors limites), rien n'est enregistré.
        $quote = $this->quote($payload['amount'], $payload['currency']);
        $donation->awaitPayment($quote);
        $this->em->flush();

        $checkoutUrl = $this->openCheckoutSession($donation, $quote, $payload);

        return [...$donation->toReceiptArray(), 'checkoutUrl' => $checkoutUrl];
    }

    /**
     * @return array<string, mixed>
     */
    public function checkoutStatus(string $sessionId): array
    {
        $donation = $this->donations->findOneByCheckoutSessionId($sessionId)
            ?? throw new ApiException('Don introuvable.', Response::HTTP_NOT_FOUND);

        if ($donation->isAwaitingPayment()) {
            try {
                $this->synchronizer->synchronize($this->gateway->retrieveSession($sessionId));
            } catch (ApiErrorException $e) {
                $this->logger->warning('Unable to refresh Stripe session {session}: {message}', [
                    'session' => $sessionId,
                    'message' => $e->getMessage(),
                ]);
            }
        }

        return $donation->toPaymentStatusArray();
    }

    /**
     * @return array<string, mixed>
     */
    private function finalizeBankTransfer(Donation $donation): array
    {
        $instructions = $this->bankTransferProvider->forDonation($donation);

        if ($instructions !== null) {
            try {
                $this->bankTransferMailer->sendInstructions($donation, $instructions);
            } catch (\Throwable $e) {
                $this->logger->warning('Unable to send bank transfer instructions email for {reference}: {message}', [
                    'reference' => $donation->getReference(),
                    'message' => $e->getMessage(),
                ]);
            }
        }

        return [
            ...$donation->toReceiptArray(),
            'bankTransfer' => $instructions,
        ];
    }

    /**
     * @param array<string, mixed> $payload
     */
    private function openCheckoutSession(Donation $donation, ChargeQuote $quote, array $payload): string
    {
        try {
            $session = $this->gateway->createDonationSession(
                $donation,
                $quote,
                CheckoutOrigin::fromPayload($payload['origin'] ?? null),
                is_string($payload['locale'] ?? null) ? $payload['locale'] : null,
            );
        } catch (ApiErrorException $e) {
            $this->logger->error('Stripe checkout creation failed for {reference}: {message}', [
                'reference' => $donation->getReference(),
                'message' => $e->getMessage(),
            ]);
            $donation->markPaymentFailed();
            $this->em->flush();

            throw new ApiException(
                'Le service de paiement est momentanément indisponible. Veuillez réessayer.',
                Response::HTTP_BAD_GATEWAY,
                [],
                $e,
            );
        }

        $donation->attachCheckoutSession($session->id);
        $this->em->flush();

        return (string) $session->url;
    }

    private function assertValidAmount(mixed $amount): string
    {
        if (!is_numeric($amount) || (float) $amount <= 0) {
            throw new ApiException('Le montant du don doit être supérieur à zéro.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        return sprintf('%.6F', (float) $amount);
    }

    private function resolveCurrency(mixed $currencyCode): SupportedCurrency
    {
        return SupportedCurrency::tryFromCode($currencyCode)
            ?? throw new ApiException('Cette devise n\'est pas prise en charge.', Response::HTTP_UNPROCESSABLE_ENTITY);
    }

    private function assertChargeable(ChargeQuote $quote): void
    {
        $currency = $quote->chargedCurrency;

        if (bccomp($quote->chargedAmount, $currency->minimumChargeAmount(), $currency->decimals()) < 0) {
            throw new ApiException(
                sprintf('Le montant minimum pour un paiement en ligne est de %s %s.', $currency->minimumChargeAmount(), $currency->value),
                Response::HTTP_UNPROCESSABLE_ENTITY,
            );
        }

        if ($quote->chargedMinorAmount() > self::MAX_MINOR_AMOUNT) {
            throw new ApiException(
                'Ce montant dépasse le plafond autorisé pour un paiement en ligne. Merci de nous contacter ou d\'opter pour un virement.',
                Response::HTTP_UNPROCESSABLE_ENTITY,
            );
        }
    }
}
