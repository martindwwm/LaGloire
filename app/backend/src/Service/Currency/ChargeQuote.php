<?php

declare(strict_types=1);

namespace App\Service\Currency;

/**
 * Résultat d'une conversion : montant saisi par le donateur et montant réellement débité via Stripe.
 */
final readonly class ChargeQuote
{
    public function __construct(
        public string $originalAmount,
        public SupportedCurrency $originalCurrency,
        public string $chargedAmount,
        public SupportedCurrency $chargedCurrency,
        public string $exchangeRate,
    ) {
    }

    public function isConverted(): bool
    {
        return $this->originalCurrency !== $this->chargedCurrency;
    }

    public function chargedMinorAmount(): int
    {
        return $this->chargedCurrency->toMinorUnits($this->chargedAmount);
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'amount' => (float) $this->originalAmount,
            'currency' => $this->originalCurrency->value,
            'chargedAmount' => (float) $this->chargedAmount,
            'chargedCurrency' => $this->chargedCurrency->value,
            'exchangeRate' => (float) $this->exchangeRate,
            'converted' => $this->isConverted(),
        ];
    }
}
