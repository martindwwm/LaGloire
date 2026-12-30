<?php

declare(strict_types=1);

namespace App\Service\Currency;

use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Détermine la devise réellement débitée via Stripe et convertit le montant saisi par le donateur.
 *
 * - Devise « de présentation » (STRIPE_PRESENTMENT_CURRENCIES) : débitée telle quelle.
 * - Toute autre devise : convertie côté serveur vers la devise de règlement (STRIPE_SETTLEMENT_CURRENCY).
 */
final class CurrencyConverter
{
    private const COMPUTATION_SCALE = 10;

    private readonly SupportedCurrency $settlementCurrency;

    /** @var list<SupportedCurrency> */
    private readonly array $presentmentCurrencies;

    public function __construct(
        private readonly ExchangeRateProviderInterface $exchangeRates,
        #[Autowire('%env(STRIPE_SETTLEMENT_CURRENCY)%')] string $settlementCurrency,
        #[Autowire('%env(STRIPE_PRESENTMENT_CURRENCIES)%')] string $presentmentCurrencies,
    ) {
        $this->settlementCurrency = SupportedCurrency::tryFromCode($settlementCurrency)
            ?? throw new \InvalidArgumentException(sprintf('Unsupported STRIPE_SETTLEMENT_CURRENCY "%s".', $settlementCurrency));

        $this->presentmentCurrencies = array_values(array_filter(array_map(
            SupportedCurrency::tryFromCode(...),
            explode(',', $presentmentCurrencies),
        )));
    }

    public function quote(string $amount, SupportedCurrency $currency): ChargeQuote
    {
        $originalAmount = $currency->round($amount);
        $chargedCurrency = $this->resolveChargedCurrency($currency);
        $rate = $this->exchangeRates->getRate($currency, $chargedCurrency);

        return new ChargeQuote(
            originalAmount: $originalAmount,
            originalCurrency: $currency,
            chargedAmount: $chargedCurrency->round(bcmul($originalAmount, $rate, self::COMPUTATION_SCALE)),
            chargedCurrency: $chargedCurrency,
            exchangeRate: $rate,
        );
    }

    private function resolveChargedCurrency(SupportedCurrency $currency): SupportedCurrency
    {
        return in_array($currency, $this->presentmentCurrencies, true) ? $currency : $this->settlementCurrency;
    }
}
