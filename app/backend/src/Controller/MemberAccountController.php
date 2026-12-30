<?php

declare(strict_types=1);

namespace App\Controller;

use App\Repository\ContactRepository;
use App\Repository\MemberRepository;
use App\Security\AuthSessionManager;
use App\Security\Password\PasswordHasher;
use App\Security\Password\PasswordPolicy;
use App\Security\RequestMemberResolver;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/member')]
class MemberAccountController extends AbstractController
{
    public function __construct(
        private readonly MemberRepository $members,
        private readonly ContactRepository $contacts,
        private readonly AuthSessionManager $authSession,
        private readonly RequestMemberResolver $memberResolver,
        private readonly PasswordPolicy $passwordPolicy,
        private readonly PasswordHasher $passwordHasher,
    ) {
    }

    #[Route('/profile', name: 'api_member_profile_update', methods: ['PUT'])]
    public function updateProfile(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }

        $data = json_decode($request->getContent(), true) ?? [];
        if (mb_strlen(trim((string) ($data['fullName'] ?? ''))) < 2) {
            return $this->json(['message' => 'Le nom complet doit contenir au moins 2 caractères.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        if (isset($data['avatarUrl']) && is_string($data['avatarUrl']) && $data['avatarUrl'] !== '') {
            $avatar = $data['avatarUrl'];
            if (strlen($avatar) > 250000 || !preg_match('/^data:image\/(jpeg|png|webp);base64,/i', $avatar)) {
                return $this->json(['message' => 'Format ou taille de photo de profil invalide (max 180 Ko).'], Response::HTTP_UNPROCESSABLE_ENTITY);
            }
        }

        $userArray = $this->members->saveProfile($member, $data);
        if (array_key_exists('newsletterSubscribed', $data)) {
            $this->contacts->subscribeNewsletter($member->getEmail(), $member, (bool) $data['newsletterSubscribed']);
        }

        $response = $this->json([
            'status' => 'ok',
            'user' => $userArray,
            'newsletterSubscribed' => $this->contacts->isMemberSubscribed($member),
        ]);

        return $this->authSession->open($response, $member, $request);
    }

    #[Route('/password', name: 'api_member_password_update', methods: ['PUT'])]
    public function updatePassword(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }

        $data = json_decode($request->getContent(), true) ?? [];
        $currentPassword = (string) ($data['currentPassword'] ?? '');
        $newPassword = (string) ($data['newPassword'] ?? '');

        if ($member->hasAccount() && !$this->passwordHasher->verify($currentPassword, $member->getPasswordHash())) {
            return $this->json(['message' => 'Le mot de passe actuel est incorrect.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $this->passwordPolicy->assertValid($newPassword, [
            'email' => $member->getEmail(),
            'fullName' => $member->getFullName(),
        ]);

        if ($this->passwordHasher->verify($newPassword, $member->getPasswordHash())) {
            return $this->json([
                'message' => 'Le nouveau mot de passe doit être différent de votre mot de passe actuel.',
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $this->members->savePassword($member, $newPassword);

        $response = $this->json(['status' => 'ok', 'message' => 'Mot de passe mis à jour avec succès.']);

        return $this->authSession->open($response, $member, $request);
    }

    #[Route('/account', name: 'api_member_account_delete', methods: ['DELETE'])]
    public function deleteAccount(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }

        if ($member->isAdmin()) {
            return $this->json(
                ['message' => 'Le compte administrateur ne peut pas être supprimé.'],
                Response::HTTP_FORBIDDEN
            );
        }

        $this->members->deleteMember($member);

        return $this->authSession->close($this->json(['status' => 'deleted']), $request);
    }
}
