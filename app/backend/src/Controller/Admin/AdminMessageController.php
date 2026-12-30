<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Security\AdminAccessGuard;
use App\Service\Admin\AdminMessageService;
use App\Service\Admin\AdminNewsletterService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin')]
final class AdminMessageController extends AbstractController
{
    public function __construct(
        private readonly AdminAccessGuard $adminGuard,
        private readonly AdminMessageService $messageService,
        private readonly AdminNewsletterService $newsletterService,
    ) {
    }

    #[Route('/messages/{id}/status', name: 'api_admin_message_status', methods: ['PATCH'])]
    public function toggleMessageStatus(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);

        return $this->json([
            'status' => 'ok',
            'message' => $this->messageService->toggleMessageStatus($id),
        ]);
    }

    #[Route('/messages/{id}/reply', name: 'api_admin_message_reply', methods: ['POST'])]
    public function replyToMessage(int $id, Request $request): JsonResponse
    {
        $admin = $this->adminGuard->requireAdmin($request);
        $payload = json_decode($request->getContent(), true) ?? [];
        $reply = (string) ($payload['reply'] ?? '');

        return $this->json([
            'status' => 'ok',
            'message' => $this->messageService->replyToMessage($id, $reply, $admin->getFullName()),
        ]);
    }

    #[Route('/messages/{id}', name: 'api_admin_message_delete', methods: ['DELETE'])]
    public function deleteMessage(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);
        $this->messageService->deleteMessage($id);

        return $this->json(['status' => 'deleted']);
    }

    #[Route('/subscribers/{id}/status', name: 'api_admin_subscriber_status', methods: ['PATCH'])]
    public function toggleSubscriber(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);

        return $this->json([
            'status' => 'ok',
            'subscriber' => $this->newsletterService->toggleSubscriber($id),
        ]);
    }

    #[Route('/subscribers/{id}', name: 'api_admin_subscriber_delete', methods: ['DELETE'])]
    public function deleteSubscriber(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);
        $this->newsletterService->deleteSubscriber($id);

        return $this->json(['status' => 'deleted']);
    }

    #[Route('/newsletter/broadcast', name: 'api_admin_newsletter_broadcast', methods: ['POST'])]
    public function broadcastNewsletter(Request $request): JsonResponse
    {
        $admin = $this->adminGuard->requireAdmin($request);
        $payload = json_decode($request->getContent(), true) ?? [];

        $result = $this->newsletterService->broadcastNewsletter(
            (string) ($payload['subject'] ?? ''),
            (string) ($payload['message'] ?? ''),
            $admin->getFullName()
        );

        return $this->json([
            'status' => 'ok',
            ...$result,
        ]);
    }
}
