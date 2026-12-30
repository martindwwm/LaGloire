<?php

declare(strict_types=1);

namespace App\Service\Currency;

use App\Exception\ExchangeRateUnavailableException;

interface ExchangeRateProviderInterface
{
    /**
     * Taux tel que : montant_cible = montant_source × taux (chaîne décimale bcmath).
     *
     * @throws ExchangeRateUnavailableException
     */
    public function getRate(SupportedCurrency $from, SupportedCurrency $to): string;
}
