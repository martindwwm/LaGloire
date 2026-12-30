<?php

declare(strict_types=1);

namespace App\Security\Password;

/**
 * Hachage des mots de passe : Argon2id lorsque disponible, bcrypt sinon.
 * Les anciens hachages restent vérifiables et sont mis à niveau à la connexion.
 */
final class PasswordHasher
{
    public function hash(string $plainPassword): string
    {
        return password_hash($plainPassword, $this->algorithm());
    }

    public function verify(string $plainPassword, ?string $hash): bool
    {
        return $hash !== null && $hash !== '' && password_verify($plainPassword, $hash);
    }

    public function needsRehash(string $hash): bool
    {
        return password_needs_rehash($hash, $this->algorithm());
    }

    private function algorithm(): string
    {
        return defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_BCRYPT;
    }
}
