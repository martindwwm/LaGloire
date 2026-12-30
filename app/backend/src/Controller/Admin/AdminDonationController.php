<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Security\AdminAccessGuard;
use App\Service\Admin\AdminDonationService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/donations')]
final class AdminDonationController extends AbstractController
{
    public function __construct(
        private readonly AdminAccessGuard $adminGuard,
        private readonly AdminDonationService $donationService,
    ) {
    }

    #[Route('/{id}/status', name: 'api_admin_donation_status', methods: ['PATCH'])]
    public function updateStatus(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);
        $payload = json_decode($request->getContent(), true) ?? [];
        $status = trim((string) ($payload['status'] ?? 'verified'));

        return $this->json([
            'status' => 'ok',
            'donation' => $this->donationService->updateStatus($id, $status),
        ]);
    }

    #[Route('/{id}', name: 'api_admin_donation_delete', methods: ['DELETE'])]
    public function delete(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);
        $this->donationService->deleteDonation($id);

        return $this->json(['status' => 'deleted']);
    }
}
