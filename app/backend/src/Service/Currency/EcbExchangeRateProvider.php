<?php

declare(strict_types=1);

namespace App\Service\Currency;

use App\Exception\ExchangeRateUnavailableException;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\Cache\CacheInterface;
use Symfony\Contracts\Cache\ItemInterface;
use Symfony\Contracts\HttpClient\Exception\ExceptionInterface as HttpClientException;
use Symfony\Contracts\HttpClient\HttpClientInterface;

/**
 * Taux de référence de la Banque centrale européenne (via l'API publique Frankfurter),
 * complétés par les parités fixes du franc CFA, toutes exprimées « pour 1 EUR ».
 */
final class EcbExchangeRateProvider implements ExchangeRateProviderInterface
{
    private const CACHE_KEY = 'exchange_rates_eur_v1';
    private const CACHE_TTL_SECONDS = 21600; // Les taux BCE ne sont publiés qu'une fois par jour ouvré.
    private const HTTP_TIMEOUT_SECONDS = 5;
    private const SCALE = 10;

    /** Parités fixes garanties par les accords de coopération monétaire de la zone franc. */
    private const FIXED_EUR_PEGS = [
        'XAF' => '655.957',
        'XOF' => '655.957',
    ];

    public function __construct(
        private readonly HttpClientInterface $httpClient,
        private readonly CacheInterface $cache,
        private readonly LoggerInterface $logger,
        #[Autowire('%env(EXCHANGE_RATES_API_URL)%')] private readonly string $apiUrl,
    ) {
    }

    public function getRate(SupportedCurrency $from, SupportedCurrency $to): string
    {
        if ($from === $to) {
            return '1';
        }

        $ratesPerEuro = $this->ratesPerEuro();

        return bcdiv($ratesPerEuro[$to->value], $ratesPerEuro[$from->value], self::SCALE);
    }

    /**
     * @return array<string, string> code devise => quantité pour 1 EUR
     */
    private function ratesPerEuro(): array
    {
        return $this->cache->get(self::CACHE_KEY, function (ItemInterface $item): array {
            $item->expiresAfter(self::CACHE_TTL_SECONDS);

            return [
                SupportedCurrency::EUR->value => '1',
                ...self::FIXED_EUR_PEGS,
                ...$this->fetchFloatingRates(),
            ];
        });
    }

    /**
     * @return array<string, string>
     */
    private function fetchFloatingRates(): array
    {
        $symbols = array_values(array_filter(
            array_map(static fn (SupportedCurrency $c): string => $c->value, SupportedCurrency::cases()),
            static fn (string $code): bool => $code !== SupportedCurrency::EUR->value && !isset(self::FIXED_EUR_PEGS[$code]),
        ));

        try {
            $payload = $this->httpClient->request('GET', $this->apiUrl, [
                'query' => ['base' => SupportedCurrency::EUR->value, 'symbols' => implode(',', $symbols)],
                'timeout' => self::HTTP_TIMEOUT_SECONDS,
            ])->toArray();
        } catch (HttpClientException $e) {
            $this->logger->error('Exchange rates fetch failed: {message}', ['message' => $e->getMessage()]);

            throw new ExchangeRateUnavailableException($e);
        }

        $rates = [];
        foreach ($symbols as $code) {
            $rate = $payload['rates'][$code] ?? null;
            if (!is_numeric($rate) || (float) $rate <= 0) {
                $this->logger->error('Exchange rate missing for {currency}', ['currency' => $code]);

                throw new ExchangeRateUnavailableException();
            }
            $rates[$code] = sprintf('%.8F', (float) $rate);
        }

        return $rates;
    }
}
