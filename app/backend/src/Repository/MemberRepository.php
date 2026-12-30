<?php

namespace App\Repository;

use App\Entity\Member;
use App\Security\Password\PasswordHasher;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Member>
 */
class MemberRepository extends ServiceEntityRepository
{
    /** @var list<string> */
    private const ALLOWED_ROLES = [
        'Bénévole',
        'Adhérent',
        "Membre d'honneur",
    ];

    public function __construct(
        ManagerRegistry $registry,
        private readonly PasswordHasher $passwordHasher,
    ) {
        parent::__construct($registry, Member::class);
    }

    public function findByEmail(string $email): ?Member
    {
        return $this->findOneBy(['email' => strtolower(trim($email))]);
    }

    public function findById(int $id): ?Member
    {
        return $this->find($id);
    }

    /**
     * Crée ou met à jour un membre à partir des données d'inscription.
     * Le mot de passe éventuel doit avoir été validé par `PasswordPolicy` en amont.
     *
     * @param array<string, mixed> $data
     */
    public function upsertMember(array $data): Member
    {
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $fullName = trim((string) ($data['fullName'] ?? ''));
        $phone = isset($data['phone']) && trim((string) $data['phone']) !== '' ? trim((string) $data['phone']) : null;
        $role = $this->normalizeRole((string) ($data['role'] ?? 'Bénévole'));
        $motivation = isset($data['motivation']) && trim((string) $data['motivation']) !== '' ? trim((string) $data['motivation']) : null;
        $rawPassword = isset($data['password']) ? (string) $data['password'] : '';
        $passwordHash = $rawPassword !== '' ? $this->passwordHasher->hash($rawPassword) : null;

        $member = $this->findByEmail($email);
        if ($member === null) {
            $member = new Member($fullName, $email);
            $this->getEntityManager()->persist($member);
        }

        $member->updateProfile($fullName, $role, $phone, $motivation, $passwordHash);
        if (array_key_exists('avatarUrl', $data)) {
            $member->setAvatarUrl((string) $data['avatarUrl']);
        }
        $this->getEntityManager()->flush();

        return $member;
    }

    /**
     * @param array<string, mixed> $data
     * @return array<string, mixed>
     */
    public function saveProfile(Member $member, array $data): array
    {
        $fullName = trim((string) ($data['fullName'] ?? $member->getFullName()));
        $role = array_key_exists('role', $data)
            ? $this->normalizeRole((string) $data['role'])
            : $member->getRole();
        $phone = array_key_exists('phone', $data) ? trim((string) $data['phone']) : null;
        $motivation = array_key_exists('motivation', $data) ? trim((string) $data['motivation']) : null;

        $member->updateProfile($fullName, $role, $phone, $motivation, null);
        if (array_key_exists('avatarUrl', $data)) {
            $member->setAvatarUrl($data['avatarUrl'] !== null ? (string) $data['avatarUrl'] : null);
        }
        $this->getEntityManager()->flush();

        return $member->toPublicArray();
    }

    /**
     * Hache et enregistre un nouveau mot de passe (déjà validé par `PasswordPolicy`).
     */
    public function savePassword(Member $member, string $plainPassword): void
    {
        $member->changePasswordHash($this->passwordHasher->hash($plainPassword));
        $this->getEntityManager()->flush();
    }

    public function deleteMember(Member $member): void
    {
        $em = $this->getEntityManager();
        $em->remove($member);
        $em->flush();
    }

    private function normalizeRole(string $role): string
    {
        $trimmed = trim($role);

        return in_array($trimmed, self::ALLOWED_ROLES, true) ? $trimmed : self::ALLOWED_ROLES[0];
    }
}
