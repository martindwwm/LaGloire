<?php

declare(strict_types=1);

namespace App\Exception;

use Symfony\Component\HttpFoundation\Response;

/**
 * Lien de réinitialisation invalide, expiré ou déjà utilisé.
 */
final class InvalidPasswordResetTokenException extends ApiException
{
    public function __construct()
    {
        parent::__construct(
            'Ce lien de réinitialisation est invalide, expiré ou a déjà été utilisé. Veuillez en demander un nouveau.',
            Response::HTTP_BAD_REQUEST,
            ['code' => 'invalid_reset_token'],
        );
    }
}
