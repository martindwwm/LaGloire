<?php

declare(strict_types=1);

namespace App\Service\Auth;

use App\Entity\Member;
use App\Exception\InvalidPasswordResetTokenException;
use App\Repository\MemberRepository;
use App\Security\Jwt\TokenType;
use App\Security\MemberTokenService;
use App\Security\Password\PasswordPolicy;
use App\Service\Mail\PasswordResetMailer;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Orchestre le flux « Mot de passe oublié » basé sur des jetons JWT à usage unique.
 */
final class PasswordResetService
{
    public const RESET_PATH = '/reinitialiser-mot-de-passe';

    private readonly string $frontendUrl;

    public function __construct(
        private readonly MemberRepository $members,
        private readonly MemberTokenService $tokens,
        private readonly PasswordPolicy $passwordPolicy,
        private readonly PasswordResetMailer $mailer,
        #[Autowire('%env(default::FRONTEND_URL)%')] ?string $frontendUrl = null,
    ) {
        $this->frontendUrl = rtrim(trim((string) $frontendUrl) ?: 'http://localhost', '/');
    }

    /**
     * Génère un JWT de réinitialisation et envoie l'e-mail via Mailpit si le compte existe.
     */
    public function requestReset(string $email, ?string $originHeader = null): void
    {
        $normalizedEmail = strtolower(trim($email));
        if ($normalizedEmail === '' || !filter_var($normalizedEmail, FILTER_VALIDATE_EMAIL)) {
            return;
        }

        $member = $this->members->findByEmail($normalizedEmail);
        if ($member === null) {
            return;
        }

        $token = $this->tokens->createPasswordResetToken($member);
        $baseUrl = $this->resolveBaseUrl($originHeader);
        $resetUrl = sprintf('%s%s?token=%s', $baseUrl, self::RESET_PATH, urlencode($token));

        $this->mailer->sendResetEmail(
            $member,
            $resetUrl,
            (int) round(TokenType::PasswordReset->ttlSeconds() / 60),
        );
    }

    /**
     * Vérifie la validité du jeton JWT de réinitialisation avant saisie du nouveau mot de passe.
     *
     * @return array{email: string, fullName: string}
     *
     * @throws InvalidPasswordResetTokenException
     */
    public function verifyToken(string $token): array
    {
        $member = $this->tokens->resolveMember($token, TokenType::PasswordReset);
        if ($member === null) {
            throw new InvalidPasswordResetTokenException();
        }

        return [
            'email' => $member->getEmail(),
            'fullName' => $member->getFullName(),
        ];
    }

    /**
     * Valide la robustesse du nouveau mot de passe, met à jour le hachage
     * (ce qui invalide immédiatement le jeton JWT) et retourne le membre.
     *
     * @throws InvalidPasswordResetTokenException
     */
    public function resetPassword(string $token, string $newPassword): Member
    {
        $member = $this->tokens->resolveMember($token, TokenType::PasswordReset);
        if ($member === null) {
            throw new InvalidPasswordResetTokenException();
        }

        $this->passwordPolicy->assertValid($newPassword, [
            'email' => $member->getEmail(),
            'fullName' => $member->getFullName(),
        ]);

        $this->members->savePassword($member, $newPassword);

        return $member;
    }

    private function resolveBaseUrl(?string $originHeader): string
    {
        $origin = trim((string) $originHeader);
        if ($origin !== '' && preg_match('#^https?://[^/\s]+$#i', $origin)) {
            return rtrim($origin, '/');
        }

        return $this->frontendUrl;
    }
}
