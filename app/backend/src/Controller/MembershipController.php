<?php

declare(strict_types=1);

namespace App\Controller;

use App\Security\AuthRateLimiter;
use App\Security\AuthSessionManager;
use App\Service\Auth\MemberRegistrationService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class MembershipController extends AbstractController
{
    public function __construct(
        private readonly MemberRegistrationService $registration,
        private readonly AuthSessionManager $authSession,
        private readonly AuthRateLimiter $rateLimiter,
    ) {
    }

    #[Route('/api/membership', name: 'api_membership_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $this->rateLimiter->consumePublicActionQuota((string) ($request->getClientIp() ?? 'unknown'), 'membership', 8);
        $data = json_decode($request->getContent(), true) ?? [];
        $password = (string) ($data['password'] ?? '');
        $member = $this->registration->register($data, false);

        $response = $this->json(['status' => 'ok', 'member' => $member->toPublicArray()], Response::HTTP_CREATED);
        if ($password !== '') {
            $this->authSession->open($response, $member, $request);
        }

        return $response;
    }
}
