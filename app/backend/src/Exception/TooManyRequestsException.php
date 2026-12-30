<?php

declare(strict_types=1);

namespace App\Exception;

use Symfony\Component\HttpFoundation\Response;

final class TooManyRequestsException extends ApiException
{
    public function __construct(int $retryAfterSeconds)
    {
        parent::__construct(
            'Trop de tentatives. Veuillez réessayer dans quelques minutes.',
            Response::HTTP_TOO_MANY_REQUESTS,
            ['retryAfter' => $retryAfterSeconds],
        );
    }
}
