<?php

declare(strict_types=1);

namespace App\Service\Donation;

use App\Entity\DonationStatus;
use App\Repository\DonationRepository;
use App\Service\Mail\DonationConfirmationMailer;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Log\LoggerInterface;
use Stripe\Checkout\Session;

/**
 * Répercute l'état d'une session Stripe Checkout sur le don correspondant.
 *
 * Appelé par le webhook (source de vérité) et par la page de retour (filet de sécurité
 * si le webhook n'est pas encore arrivé). Toutes les transitions sont idempotentes.
 */
final class DonationPaymentSynchronizer
{
    private const PAID_STATUSES = ['paid', 'no_payment_required'];

    public function __construct(
        private readonly DonationRepository $donations,
        private readonly EntityManagerInterface $em,
        private readonly LoggerInterface $logger,
        private readonly DonationConfirmationMailer $confirmationMailer,
    ) {
    }

    public function synchronize(Session $session, bool $asyncPaymentFailed = false): void
    {
        $donation = $this->donations->findOneByCheckoutSessionId($session->id);
        if ($donation === null) {
            $this->logger->warning('Stripe session {session} does not match any donation.', ['session' => $session->id]);

            return;
        }

        $wasPaid = $donation->toAdminArray()['status'] === DonationStatus::Paid->value;

        match (true) {
            $asyncPaymentFailed => $donation->markPaymentFailed(),
            $session->status === Session::STATUS_EXPIRED => $donation->markCheckoutExpired(),
            in_array($session->payment_status, self::PAID_STATUSES, true) => $donation->markPaid(
                self::extractId($session->payment_intent),
                self::extractId($session->subscription),
            ),
            default => null, // Paiement asynchrone encore en cours (ex. prélèvement SEPA).
        };

        $this->em->flush();

        $isNowPaid = $donation->toAdminArray()['status'] === DonationStatus::Paid->value;
        if (!$wasPaid && $isNowPaid) {
            try {
                $this->confirmationMailer->sendReceipt($donation);
            } catch (\Throwable $e) {
                $this->logger->warning('Failed to send Stripe donation receipt email: {error}', [
                    'error' => $e->getMessage(),
                ]);
            }
        }
    }

    private static function extractId(mixed $resource): ?string
    {
        return is_string($resource) ? $resource : ($resource->id ?? null);
    }
}
