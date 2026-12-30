<?php

declare(strict_types=1);

namespace App\Security\Password;

/**
 * Règles de robustesse non respectées. Les valeurs sont partagées avec le
 * frontend (`src/utils/passwordPolicy.js`) pour un affichage traduit.
 */
enum PasswordViolation: string
{
    case TooShort = 'too_short';
    case TooLong = 'too_long';
    case MissingLowercase = 'missing_lowercase';
    case MissingUppercase = 'missing_uppercase';
    case MissingDigit = 'missing_digit';
    case MissingSymbol = 'missing_symbol';
    case RepeatedCharacters = 'repeated_characters';
    case ContainsPersonalInfo = 'contains_personal_info';
    case TooCommon = 'too_common';

    public function message(): string
    {
        return match ($this) {
            self::TooShort => sprintf('Au moins %d caractères.', PasswordPolicy::MIN_LENGTH),
            self::TooLong => sprintf('Au maximum %d caractères.', PasswordPolicy::MAX_LENGTH),
            self::MissingLowercase => 'Au moins une lettre minuscule.',
            self::MissingUppercase => 'Au moins une lettre majuscule.',
            self::MissingDigit => 'Au moins un chiffre.',
            self::MissingSymbol => 'Au moins un caractère spécial.',
            self::RepeatedCharacters => 'Pas plus de 2 caractères identiques consécutifs.',
            self::ContainsPersonalInfo => 'Ne doit pas contenir votre nom ou votre e-mail.',
            self::TooCommon => 'Ce mot de passe est trop courant.',
        };
    }
}
