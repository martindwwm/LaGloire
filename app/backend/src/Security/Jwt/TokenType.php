<?php

declare(strict_types=1);

namespace App\Security\Jwt;

/**
 * Finalité d'un jeton JWT. Chaque type a sa propre durée de vie et un jeton
 * ne peut jamais être utilisé pour une autre finalité que la sienne.
 */
enum TokenType: string
{
    /** Session membre transportée dans le cookie HttpOnly. */
    case Access = 'access';

    /** Lien de réinitialisation de mot de passe envoyé par e-mail. */
    case PasswordReset = 'password_reset';

    /** Lien de confirmation d'adresse e-mail envoyé à l'inscription. */
    case EmailVerification = 'email_verification';

    public function ttlSeconds(): int
    {
        return match ($this) {
            self::Access => 7 * 24 * 3600,
            self::PasswordReset => 30 * 60,
            self::EmailVerification => 24 * 3600,
        };
    }
}
