<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Security\AdminAccessGuard;
use App\Service\Admin\AdminMemberService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/members')]
final class AdminMemberController extends AbstractController
{
    public function __construct(
        private readonly AdminAccessGuard $adminGuard,
        private readonly AdminMemberService $memberService,
    ) {
    }

    #[Route('/{id}', name: 'api_admin_member_update', methods: ['PATCH'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $admin = $this->adminGuard->requireAdmin($request);
        $payload = json_decode($request->getContent(), true) ?? [];

        return $this->json([
            'status' => 'ok',
            'member' => $this->memberService->updateMember($id, $payload, $admin),
        ]);
    }

    #[Route('/{id}', name: 'api_admin_member_delete', methods: ['DELETE'])]
    public function delete(int $id, Request $request): JsonResponse
    {
        $admin = $this->adminGuard->requireAdmin($request);
        $this->memberService->deleteMember($id, $admin);

        return $this->json(['status' => 'deleted']);
    }
}
