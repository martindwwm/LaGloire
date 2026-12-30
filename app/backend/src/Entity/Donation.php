<?php

namespace App\Entity;

use App\Repository\DonationRepository;
use App\Service\Currency\ChargeQuote;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: DonationRepository::class)]
#[ORM\Table(name: 'donations')]
#[ORM\UniqueConstraint(name: 'uniq_donations_reference', columns: ['reference'])]
#[ORM\UniqueConstraint(name: 'uniq_donations_stripe_session', columns: ['stripe_checkout_session_id'])]
#[ORM\Index(name: 'idx_donations_email', columns: ['donor_email'])]
#[ORM\Index(name: 'idx_donations_type', columns: ['donation_type'])]
class Donation
{
    public const PAYMENT_METHOD_CARD = 'card';
    public const FREQUENCY_MONTHLY = 'monthly';

    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Member::class, inversedBy: 'donations')]
    #[ORM\JoinColumn(name: 'member_id', referencedColumnName: 'id', nullable: true, onDelete: 'SET NULL')]
    private ?Member $member = null;

    #[ORM\Column(length: 40)]
    private string $reference;
    #[ORM\Column(name: 'donation_type', length: 60)]
    private string $donationType;
    #[ORM\Column(name: 'sacrifice_subtype', length: 60, nullable: true)]
    private ?string $sacrificeSubtype = null;
    #[ORM\Column(length: 30, options: ['default' => 'once'])]
    private string $frequency = 'once';
    #[ORM\Column(type: Types::DECIMAL, precision: 12, scale: 2)]
    private string $amount;
    #[ORM\Column(length: 10, options: ['default' => 'EUR'])]
    private string $currency = 'EUR';
    #[ORM\Column(name: 'payment_method', length: 40)]
    private string $paymentMethod;
    #[ORM\Column(name: 'donor_name', length: 180)]
    private string $donorName;
    #[ORM\Column(name: 'donor_email', length: 190)]
    private string $donorEmail;
    #[ORM\Column(name: 'donor_phone', length: 50, nullable: true)]
    private ?string $donorPhone = null;
    #[ORM\Column(name: 'donor_address', length: 255, nullable: true)]
    private ?string $donorAddress = null;
    #[ORM\Column(name: 'donor_city', length: 120, nullable: true)]
    private ?string $donorCity = null;
    #[ORM\Column(name: 'donor_postal_code', length: 30, nullable: true)]
    private ?string $donorPostalCode = null;
    #[ORM\Column(name: 'is_anonymous', type: Types::BOOLEAN, options: ['default' => false])]
    private bool $isAnonymous = false;
    #[ORM\Column(name: 'wants_tax_receipt', type: Types::BOOLEAN, options: ['default' => false])]
    private bool $wantsTaxReceipt = false;
    #[ORM\Column(name: 'prayer_intention', type: Types::TEXT, nullable: true)]
    private ?string $prayerIntention = null;
    #[ORM\Column(length: 30, options: ['default' => 'registered'])]
    private string $status = 'registered';
    #[ORM\Column(name: 'created_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $createdAt;

    /** Montant réellement débité via Stripe (après conversion éventuelle). */
    #[ORM\Column(name: 'charged_amount', type: Types::DECIMAL, precision: 12, scale: 2, nullable: true)]
    private ?string $chargedAmount = null;
    #[ORM\Column(name: 'charged_currency', length: 3, nullable: true)]
    private ?string $chargedCurrency = null;
    #[ORM\Column(name: 'exchange_rate', type: Types::DECIMAL, precision: 18, scale: 8, nullable: true)]
    private ?string $exchangeRate = null;
    #[ORM\Column(name: 'stripe_checkout_session_id', length: 255, nullable: true)]
    private ?string $stripeCheckoutSessionId = null;
    #[ORM\Column(name: 'stripe_payment_intent_id', length: 255, nullable: true)]
    private ?string $stripePaymentIntentId = null;
    #[ORM\Column(name: 'stripe_subscription_id', length: 255, nullable: true)]
    private ?string $stripeSubscriptionId = null;
    #[ORM\Column(name: 'paid_at', type: Types::DATETIME_IMMUTABLE, nullable: true)]
    private ?\DateTimeImmutable $paidAt = null;

    public function __construct(string $reference, array $payload, ?Member $member = null)
    {
        $donor = is_array($payload['donor'] ?? null) ? $payload['donor'] : [];
        $options = is_array($payload['options'] ?? null) ? $payload['options'] : [];
        $this->reference = $reference;
        $this->member = $member;
        $this->donationType = trim((string) ($payload['donationType'] ?? 'offering'));
        $this->sacrificeSubtype = isset($payload['sacrificeSubtype']) ? trim((string) $payload['sacrificeSubtype']) : null;
        $this->frequency = trim((string) ($payload['frequency'] ?? 'once'));
        $this->amount = number_format((float) ($payload['amount'] ?? 0), 2, '.', '');
        $this->currency = strtoupper(trim((string) ($payload['currency'] ?? 'EUR')));
        $this->paymentMethod = trim((string) ($payload['paymentMethod'] ?? 'card'));
        $this->isAnonymous = !empty($options['isAnonymous']);
        $this->wantsTaxReceipt = !empty($options['wantsTaxReceipt']);
        $this->donorName = $this->isAnonymous ? 'Anonyme' : trim((string) ($donor['fullName'] ?? 'Anonyme'));
        $this->donorEmail = strtolower(trim((string) ($donor['email'] ?? '')));
        $this->donorPhone = isset($donor['phone']) ? trim((string) $donor['phone']) : null;
        $this->donorAddress = isset($donor['address']) ? trim((string) $donor['address']) : null;
        $this->donorCity = isset($donor['city']) ? trim((string) $donor['city']) : null;
        $this->donorPostalCode = isset($donor['postalCode']) ? trim((string) $donor['postalCode']) : null;
        $this->prayerIntention = !empty(trim((string) ($payload['prayerIntention'] ?? ''))) ? trim((string) $payload['prayerIntention']) : null;
        $this->createdAt = new \DateTimeImmutable();
    }

    public function toReceiptArray(): array
    {
        return ['id' => (int) $this->id, 'reference' => $this->reference, 'memberId' => $this->member?->getId(), 'status' => $this->status, 'createdAt' => $this->createdAt->format(DATE_ATOM)];
    }

    public function setStatus(string $status): void
    {
        $this->status = $status;
    }

    public function getMember(): ?Member
    {
        return $this->member;
    }

    public function getReference(): string
    {
        return $this->reference;
    }

    public function getDonationType(): string
    {
        return $this->donationType;
    }

    public function getSacrificeSubtype(): ?string
    {
        return $this->sacrificeSubtype;
    }

    public function getDonorEmail(): string
    {
        return $this->donorEmail;
    }

    public function getDonorName(): string
    {
        return $this->donorName;
    }

    public function getAmount(): string
    {
        return $this->amount;
    }

    public function getCurrency(): string
    {
        return $this->currency;
    }

    public function requiresOnlinePayment(): bool
    {
        return $this->paymentMethod === self::PAYMENT_METHOD_CARD;
    }

    public function isRecurring(): bool
    {
        return $this->frequency === self::FREQUENCY_MONTHLY;
    }

    public function isAwaitingPayment(): bool
    {
        return $this->status === DonationStatus::PendingPayment->value;
    }

    /**
     * Fige le montant à débiter (conversion comprise) avant la redirection vers Stripe Checkout.
     */
    public function awaitPayment(ChargeQuote $quote): void
    {
        $this->amount = $quote->originalAmount;
        $this->currency = $quote->originalCurrency->value;
        $this->chargedAmount = $quote->chargedAmount;
        $this->chargedCurrency = $quote->chargedCurrency->value;
        $this->exchangeRate = $quote->exchangeRate;
        $this->status = DonationStatus::PendingPayment->value;
    }

    public function attachCheckoutSession(string $sessionId): void
    {
        $this->stripeCheckoutSessionId = $sessionId;
    }

    /**
     * Idempotent : Stripe peut livrer plusieurs fois le même événement.
     */
    public function markPaid(?string $paymentIntentId, ?string $subscriptionId): void
    {
        if ($this->status === DonationStatus::Paid->value) {
            return;
        }

        $this->status = DonationStatus::Paid->value;
        $this->paidAt = new \DateTimeImmutable();
        $this->stripePaymentIntentId = $paymentIntentId;
        $this->stripeSubscriptionId = $subscriptionId;
    }

    public function markPaymentFailed(): void
    {
        if ($this->isAwaitingPayment()) {
            $this->status = DonationStatus::Failed->value;
        }
    }

    public function markCheckoutExpired(): void
    {
        if ($this->isAwaitingPayment()) {
            $this->status = DonationStatus::Expired->value;
        }
    }

    /**
     * Données non sensibles exposées à la page de retour Stripe (aucune donnée personnelle).
     *
     * @return array<string, mixed>
     */
    public function toPaymentStatusArray(): array
    {
        return [
            'reference' => $this->reference,
            'status' => $this->status,
            'donationType' => $this->donationType,
            'sacrificeSubtype' => $this->sacrificeSubtype,
            'frequency' => $this->frequency,
            'amount' => (float) $this->amount,
            'currency' => $this->currency,
            'chargedAmount' => $this->chargedAmount !== null ? (float) $this->chargedAmount : null,
            'chargedCurrency' => $this->chargedCurrency,
            'paymentMethod' => $this->paymentMethod,
            'wantsTaxReceipt' => $this->wantsTaxReceipt,
        ];
    }

    public function toHistoryArray(): array
    {
        return ['id' => (int) $this->id, 'reference' => $this->reference, 'donationType' => $this->donationType, 'sacrificeSubtype' => $this->sacrificeSubtype, 'frequency' => $this->frequency, 'amount' => (float) $this->amount, 'currency' => $this->currency, 'chargedAmount' => $this->chargedAmount !== null ? (float) $this->chargedAmount : null, 'chargedCurrency' => $this->chargedCurrency, 'paymentMethod' => $this->paymentMethod, 'wantsTaxReceipt' => $this->wantsTaxReceipt, 'prayerIntention' => $this->prayerIntention, 'status' => $this->status, 'createdAt' => $this->createdAt->format('Y-m-d H:i:s')];
    }

    public function toAdminArray(): array
    {
        return [
            ...$this->toHistoryArray(),
            'donorName' => $this->donorName,
            'donorEmail' => $this->donorEmail,
            'donorPhone' => $this->donorPhone,
            'isAnonymous' => $this->isAnonymous,
            'memberId' => $this->member?->getId(),
        ];
    }
}
