<?php

declare(strict_types=1);

namespace App\Service\Auth;

use App\Entity\Member;
use App\Exception\ApiException;
use App\Repository\MemberRepository;
use App\Security\Password\PasswordPolicy;
use Symfony\Component\HttpFoundation\Response;

/**
 * Service centralisé d'inscription et d'adhésion membre (utilisé par `/api/auth/register` et `/api/membership`).
 */
final class MemberRegistrationService
{
    public function __construct(
        private readonly MemberRepository $members,
        private readonly PasswordPolicy $passwordPolicy,
    ) {
    }

    /**
     * @param array<string, mixed> $data
     */
    public function register(array $data, bool $requirePassword = true): Member
    {
        $fullName = trim((string) ($data['fullName'] ?? ''));
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');

        if (mb_strlen($fullName) < 2) {
            throw new ApiException('Le nom complet doit contenir au moins 2 caractères.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new ApiException('Veuillez fournir une adresse e-mail valide.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        if ($requirePassword || $password !== '') {
            $this->passwordPolicy->assertValid($password, ['email' => $email, 'fullName' => $fullName]);
        }

        $existing = $this->members->findByEmail($email);
        if ($existing !== null && $existing->hasAccount()) {
            throw new ApiException(
                'Un compte membre existe déjà avec cette adresse e-mail. Connectez-vous ou utilisez une autre adresse.',
                Response::HTTP_CONFLICT,
            );
        }

        return $this->members->upsertMember($data);
    }
}
