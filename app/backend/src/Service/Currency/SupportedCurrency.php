<?php

declare(strict_types=1);

namespace App\Service\Currency;

/**
 * Devises acceptées pour les dons (miroir de `DONATION_CURRENCIES` côté frontend).
 *
 * Les montants manipulés sont des chaînes décimales (bcmath) pour éviter toute
 * erreur d'arrondi liée aux flottants.
 */
enum SupportedCurrency: string
{
    case EUR = 'EUR';
    case USD = 'USD';
    case GBP = 'GBP';
    case CHF = 'CHF';
    case CAD = 'CAD';
    case XAF = 'XAF';
    case XOF = 'XOF';

    public static function tryFromCode(mixed $code): ?self
    {
        return is_string($code) ? self::tryFrom(strtoupper(trim($code))) : null;
    }

    /**
     * Nombre de décimales de l'unité mineure (les francs CFA sont des devises « zero-decimal » chez Stripe).
     */
    public function decimals(): int
    {
        return match ($this) {
            self::XAF, self::XOF => 0,
            default => 2,
        };
    }

    /**
     * Montant minimum accepté par Stripe pour une charge dans cette devise.
     *
     * @see https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts
     */
    public function minimumChargeAmount(): string
    {
        return match ($this) {
            self::GBP => '0.30',
            self::XAF, self::XOF => '500',
            default => '0.50',
        };
    }

    /**
     * Arrondit (demi supérieur) un montant positif à la précision de la devise.
     */
    public function round(string $amount): string
    {
        $halfUnit = '0.' . str_repeat('0', $this->decimals()) . '5';

        return bcadd($amount, $halfUnit, $this->decimals());
    }

    /**
     * Convertit un montant décimal en unités mineures (centimes, ou unités pour XAF/XOF).
     */
    public function toMinorUnits(string $amount): int
    {
        return (int) bcmul($this->round($amount), bcpow('10', (string) $this->decimals()), 0);
    }
}
