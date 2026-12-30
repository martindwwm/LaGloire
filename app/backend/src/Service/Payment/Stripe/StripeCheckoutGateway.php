<?php

declare(strict_types=1);

namespace App\Service\Payment\Stripe;

use App\Entity\Donation;
use App\Exception\ApiException;
use App\Service\Currency\ChargeQuote;
use Stripe\Checkout\Session;
use Stripe\Exception\ApiErrorException;
use Stripe\StripeClient;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Response;

/**
 * Création et lecture des sessions Stripe Checkout pour les dons (paiement unique ou abonnement mensuel).
 */
final class StripeCheckoutGateway
{
    private const SUPPORTED_LOCALES = ['fr', 'en'];
    private const DEFAULT_LOCALE = 'fr';

    /** Libellés affichés sur la page de paiement Stripe. */
    private const DONATION_LABELS = [
        'fr' => [
            'tithe' => 'Dîme',
            'offering' => 'Offrande',
            'sacrifice' => 'Sacrifice',
            'thanksgiving' => 'Action de grâce',
            'seed_mission' => 'Semence & Missions',
            'almsgiving' => 'Aumône & Solidarité',
        ],
        'en' => [
            'tithe' => 'Tithe',
            'offering' => 'Offering',
            'sacrifice' => 'Sacrifice',
            'thanksgiving' => 'Thanksgiving',
            'seed_mission' => 'Seed & Missions',
            'almsgiving' => 'Almsgiving & Solidarity',
        ],
    ];

    private const CONVERSION_NOTICE = [
        'fr' => 'Montant de votre don : %s %s, converti au taux de référence BCE du jour.',
        'en' => 'Your donation: %s %s, converted at today\'s ECB reference rate.',
    ];

    private ?StripeClient $client = null;

    public function __construct(
        #[Autowire('%env(default::STRIPE_SECRET_KEY)%')] private readonly ?string $secretKey,
        #[Autowire('%env(FRONTEND_URL)%')] private readonly string $frontendUrl,
    ) {
    }

    /**
     * @throws ApiErrorException
     */
    public function createDonationSession(Donation $donation, ChargeQuote $quote, CheckoutOrigin $origin, ?string $locale): Session
    {
        $locale = in_array($locale, self::SUPPORTED_LOCALES, true) ? $locale : self::DEFAULT_LOCALE;
        $returnUrl = rtrim($this->frontendUrl, '/') . $origin->path();
        $metadata = [
            'donation_reference' => $donation->getReference(),
            'donation_type' => $donation->getDonationType(),
            'original_amount' => $quote->originalAmount,
            'original_currency' => $quote->originalCurrency->value,
            'exchange_rate' => $quote->exchangeRate,
        ];

        $params = [
            'mode' => $donation->isRecurring() ? 'subscription' : 'payment',
            'client_reference_id' => $donation->getReference(),
            'customer_email' => $donation->getDonorEmail(),
            'locale' => $locale,
            'line_items' => [[
                'quantity' => 1,
                'price_data' => $this->buildPriceData($donation, $quote, $locale),
            ]],
            'metadata' => $metadata,
            'success_url' => $returnUrl . '?checkout=success&session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => $returnUrl . '?checkout=cancelled',
        ];

        if ($donation->isRecurring()) {
            $params['subscription_data'] = ['metadata' => $metadata];
        } else {
            $params['submit_type'] = 'donate';
            $params['payment_intent_data'] = ['metadata' => $metadata];
        }

        return $this->client()->checkout->sessions->create($params, [
            'idempotency_key' => 'donation-checkout-' . $donation->getReference(),
        ]);
    }

    /**
     * @throws ApiErrorException
     */
    public function retrieveSession(string $sessionId): Session
    {
        return $this->client()->checkout->sessions->retrieve($sessionId);
    }

    /**
     * @return array<string, mixed>
     */
    private function buildPriceData(Donation $donation, ChargeQuote $quote, string $locale): array
    {
        $productData = ['name' => sprintf('LaGloire — %s', $this->labelFor($donation, $locale))];

        if ($quote->isConverted()) {
            $productData['description'] = sprintf(
                self::CONVERSION_NOTICE[$locale],
                $this->formatAmount($quote->originalAmount, $quote->originalCurrency->decimals(), $locale),
                $quote->originalCurrency->value,
            );
        }

        $priceData = [
            'currency' => strtolower($quote->chargedCurrency->value),
            'unit_amount' => $quote->chargedMinorAmount(),
            'product_data' => $productData,
        ];

        if ($donation->isRecurring()) {
            $priceData['recurring'] = ['interval' => 'month'];
        }

        return $priceData;
    }

    private function labelFor(Donation $donation, string $locale): string
    {
        return self::DONATION_LABELS[$locale][$donation->getDonationType()] ?? self::DONATION_LABELS[$locale]['offering'];
    }

    private function formatAmount(string $amount, int $decimals, string $locale): string
    {
        return $locale === 'fr'
            ? number_format((float) $amount, $decimals, ',', ' ')
            : number_format((float) $amount, $decimals, '.', ',');
    }

    private function client(): StripeClient
    {
        if ($this->secretKey === null || trim($this->secretKey) === '') {
            throw new ApiException('Le paiement en ligne n\'est pas encore configuré.', Response::HTTP_SERVICE_UNAVAILABLE);
        }

        return $this->client ??= new StripeClient($this->secretKey);
    }
}
