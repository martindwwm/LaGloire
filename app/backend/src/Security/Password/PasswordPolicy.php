<?php

declare(strict_types=1);

namespace App\Security\Password;

use App\Exception\WeakPasswordException;

/**
 * Politique de robustesse des mots de passe membres.
 *
 * Appliquée à la création de compte, au changement et à la réinitialisation
 * du mot de passe (jamais à la connexion, pour ne pas bloquer les anciens comptes).
 */
final class PasswordPolicy
{
    public const MIN_LENGTH = 12;
    public const MAX_LENGTH = 128;

    /** Longueur minimale d'un fragment personnel (nom, e-mail) pour être recherché. */
    private const PERSONAL_FRAGMENT_MIN_LENGTH = 3;

    /** Extrait des mots de passe les plus fréquemment compromis. */
    private const COMMON_PASSWORDS = [
        'password', 'motdepasse', 'azerty', 'qwerty', 'admin', 'welcome', 'bienvenue',
        'iloveyou', 'jetaime', 'soleil', 'dragon', 'football', 'monkey', 'letmein',
        'abc123', 'lagloire', 'jesus', 'dieu', 'amen', 'sunshine', 'princess', 'master',
    ];

    /**
     * @param array{email?: ?string, fullName?: ?string} $context Données personnelles à exclure
     *
     * @throws WeakPasswordException
     */
    public function assertValid(string $password, array $context = []): void
    {
        $violations = $this->validate($password, $context);
        if ($violations !== []) {
            throw new WeakPasswordException($violations);
        }
    }

    /**
     * @param array{email?: ?string, fullName?: ?string} $context
     *
     * @return list<PasswordViolation>
     */
    public function validate(string $password, array $context = []): array
    {
        $length = mb_strlen($password);
        $violations = [];

        if ($length < self::MIN_LENGTH) {
            $violations[] = PasswordViolation::TooShort;
        }
        if ($length > self::MAX_LENGTH) {
            $violations[] = PasswordViolation::TooLong;
        }
        if (!preg_match('/\p{Ll}/u', $password)) {
            $violations[] = PasswordViolation::MissingLowercase;
        }
        if (!preg_match('/\p{Lu}/u', $password)) {
            $violations[] = PasswordViolation::MissingUppercase;
        }
        if (!preg_match('/\d/', $password)) {
            $violations[] = PasswordViolation::MissingDigit;
        }
        if (!preg_match('/[^\p{L}\d\s]/u', $password)) {
            $violations[] = PasswordViolation::MissingSymbol;
        }
        if (preg_match('/(.)\1{2,}/u', $password)) {
            $violations[] = PasswordViolation::RepeatedCharacters;
        }
        if ($this->containsPersonalInfo($password, $context)) {
            $violations[] = PasswordViolation::ContainsPersonalInfo;
        }
        if ($this->isCommon($password)) {
            $violations[] = PasswordViolation::TooCommon;
        }

        return $violations;
    }

    /**
     * @param array{email?: ?string, fullName?: ?string} $context
     */
    private function containsPersonalInfo(string $password, array $context): bool
    {
        $haystack = $this->normalize($password);
        $fragments = preg_split('/[\s@._\-+]+/u', $this->normalize(
            trim(($context['fullName'] ?? '').' '.strstr(($context['email'] ?? '').'@', '@', true))
        )) ?: [];

        foreach ($fragments as $fragment) {
            if (mb_strlen($fragment) >= self::PERSONAL_FRAGMENT_MIN_LENGTH && str_contains($haystack, $fragment)) {
                return true;
            }
        }

        return false;
    }

    private function isCommon(string $password): bool
    {
        // Retire chiffres et symboles finaux : « Azerty2024! » est assimilé à « azerty ».
        $core = preg_replace('/[\d\W_]+$/u', '', $this->normalize($password)) ?? '';

        return in_array($core, self::COMMON_PASSWORDS, true);
    }

    private function normalize(string $value): string
    {
        $ascii = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $value);

        return mb_strtolower($ascii !== false ? $ascii : $value);
    }
}
