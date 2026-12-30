<?php

declare(strict_types=1);

namespace App\Security;

use App\Entity\Member;
use App\Repository\MemberRepository;
use App\Security\Jwt\TokenType;

/**
 * Émission et résolution des jetons JWT liés à un membre.
 *
 * Chaque jeton embarque l'empreinte (`pwf`) du hachage de mot de passe courant :
 * dès que le mot de passe change, toutes les sessions ouvertes et tous les liens
 * de réinitialisation émis auparavant deviennent invalides (usage unique garanti).
 */
final class MemberTokenService
{
    private const FINGERPRINT_CLAIM = 'pwf';

    public function __construct(
        private readonly JwtManager $jwt,
        private readonly MemberRepository $members,
    ) {
    }

    public function createAccessToken(Member $member): string
    {
        return $this->create(TokenType::Access, $member);
    }

    public function createPasswordResetToken(Member $member): string
    {
        return $this->create(TokenType::PasswordReset, $member);
    }

    public function createEmailVerificationToken(Member $member): string
    {
        return $this->create(TokenType::EmailVerification, $member);
    }

    public function resolveMember(string $token, TokenType $type): ?Member
    {
        $claims = $this->jwt->decode($token, $type);
        if ($claims === null) {
            return null;
        }

        $member = $this->members->findById($claims['sub']);
        if ($member === null) {
            return null;
        }

        $expected = $this->fingerprintOf($member);

        return hash_equals($expected, (string) ($claims[self::FINGERPRINT_CLAIM] ?? '')) ? $member : null;
    }

    private function create(TokenType $type, Member $member): string
    {
        return $this->jwt->encode($type, (int) $member->getId(), [
            self::FINGERPRINT_CLAIM => $this->fingerprintOf($member),
        ]);
    }

    private function fingerprintOf(Member $member): string
    {
        return $this->jwt->fingerprint($member->getId().'|'.($member->getPasswordHash() ?? ''));
    }
}
