<?php

declare(strict_types=1);

namespace App\Exception;

use Symfony\Component\HttpFoundation\Response;

final class ExchangeRateUnavailableException extends ApiException
{
    public function __construct(?\Throwable $previous = null)
    {
        parent::__construct(
            'Le service de conversion de devises est momentanément indisponible. Veuillez réessayer dans quelques instants.',
            Response::HTTP_SERVICE_UNAVAILABLE,
            [],
            $previous,
        );
    }
}
