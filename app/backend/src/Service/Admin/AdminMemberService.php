<?php

declare(strict_types=1);

namespace App\Service\Admin;

use App\Entity\Member;
use App\Exception\ApiException;
use App\Repository\MemberRepository;
use App\Service\Notification\MemberNotificationService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Opérations d'administration sur les comptes membres (engagement, statut actif/suspendu, suppression).
 * Politique mono-administrateur : le compte administrateur n'est ni modifiable ni attribuable ici.
 */
final class AdminMemberService
{
    /** @var list<string> */
    private const ALLOWED_ROLES = [
        'Bénévole',
        'Adhérent',
        "Membre d'honneur",
    ];

    /** @var list<string> */
    private const MANAGEABLE_STATUSES = [
        Member::STATUS_ACTIVE,
        Member::STATUS_SUSPENDED,
    ];

    public function __construct(
        private readonly MemberRepository $members,
        private readonly EntityManagerInterface $em,
        private readonly MemberNotificationService $notifications,
    ) {
    }

    /**
     * @param array{role?: string, status?: string, isAdmin?: bool} $payload
     * @return array<string, mixed>
     */
    public function updateMember(int $id, array $payload, Member $currentAdmin): array
    {
        $member = $this->findOrFail($id);

        if ($member->getId() === $currentAdmin->getId() || $member->isAdmin()) {
            throw new ApiException(
                'Le compte administrateur ne peut pas être modifié depuis la gestion des membres.',
                Response::HTTP_FORBIDDEN
            );
        }

        if (isset($payload['role'])) {
            $role = trim((string) $payload['role']);
            if (!in_array($role, self::ALLOWED_ROLES, true)) {
                throw new ApiException('Niveau d’engagement invalide.', Response::HTTP_UNPROCESSABLE_ENTITY);
            }
            $previousRole = $member->getRole();
            if ($previousRole !== $role) {
                $member->setRole($role);
                $this->notifications->notify(
                    $member,
                    'role_updated',
                    'profile',
                    'Engagement mis à jour',
                    sprintf('Un administrateur a mis à jour votre engagement : %s.', $role),
                    'profile'
                );
            }
        }

        if (isset($payload['status'])) {
            $nextStatus = trim((string) $payload['status']);
            if (!in_array($nextStatus, self::MANAGEABLE_STATUSES, true)) {
                throw new ApiException(
                    'Seuls les statuts actif et suspendu peuvent être attribués à un membre.',
                    Response::HTTP_UNPROCESSABLE_ENTITY
                );
            }
            $previousStatus = $member->getStatus();
            if ($previousStatus !== $nextStatus) {
                $member->setStatus($nextStatus);
                $statusBody = $nextStatus === Member::STATUS_SUSPENDED
                    ? 'Votre compte a été temporairement suspendu par un administrateur.'
                    : 'Votre compte membre a été réactivé par un administrateur.';
                $this->notifications->notify(
                    $member,
                    'status_updated',
                    'verified',
                    'Statut du compte mis à jour',
                    $statusBody,
                    'overview'
                );
            }
        } elseif (array_key_exists('isAdmin', $payload) && (bool) $payload['isAdmin']) {
            throw new ApiException(
                'La nomination d’autres administrateurs est désactivée.',
                Response::HTTP_FORBIDDEN
            );
        }

        $this->em->flush();

        return $member->toPublicArray();
    }

    public function deleteMember(int $id, Member $currentAdmin): void
    {
        $member = $this->findOrFail($id);
        if ($member->getId() === $currentAdmin->getId() || $member->isAdmin()) {
            throw new ApiException(
                'Le compte administrateur ne peut pas être supprimé.',
                Response::HTTP_FORBIDDEN
            );
        }

        $this->members->deleteMember($member);
    }

    private function findOrFail(int $id): Member
    {
        $member = $this->members->findById($id);
        if ($member === null) {
            throw new ApiException('Membre introuvable.', Response::HTTP_NOT_FOUND);
        }

        return $member;
    }
}
