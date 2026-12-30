<?php

declare(strict_types=1);

namespace App\Exception;

use Symfony\Component\HttpFoundation\Response;

final class AccessDeniedApiException extends ApiException
{
    public function __construct(string $message = 'Accès réservé aux administrateurs.')
    {
        parent::__construct($message, Response::HTTP_FORBIDDEN);
    }
}
