<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Security\AdminAccessGuard;
use App\Service\Admin\AdminDashboardService;
use App\Service\MinistrySettingsService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin')]
final class AdminDashboardController extends AbstractController
{
    public function __construct(
        private readonly AdminAccessGuard $adminGuard,
        private readonly AdminDashboardService $dashboard,
        private readonly MinistrySettingsService $settings,
    ) {
    }

    #[Route('/overview', name: 'api_admin_overview', methods: ['GET'])]
    public function overview(Request $request): JsonResponse
    {
        $admin = $this->adminGuard->requireAdmin($request);

        return $this->json([
            'admin' => $admin->toPublicArray(),
            ...$this->dashboard->getOverview(),
        ]);
    }

    #[Route('/settings/daily-word', name: 'api_admin_daily_word_update', methods: ['PUT'])]
    public function updateDailyWord(Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);
        $payload = json_decode($request->getContent(), true) ?? [];

        return $this->json([
            'status' => 'ok',
            'dailyWord' => $this->settings->saveDailyWord($payload),
        ]);
    }
}
