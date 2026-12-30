<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Entity\MinistryEvent;
use App\Security\AdminAccessGuard;
use App\Service\Admin\AdminEventService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class AdminEventController extends AbstractController
{
    public function __construct(
        private readonly AdminAccessGuard $adminGuard,
        private readonly AdminEventService $eventService,
        private readonly EntityManagerInterface $em,
    ) {
    }

    #[Route('/api/events', name: 'api_events_list', methods: ['GET'])]
    public function listPublic(): JsonResponse
    {
        $events = $this->em->getRepository(MinistryEvent::class)->findBy([], ['eventDate' => 'ASC'], 20);
        $publicEvents = array_values(array_filter(
            $events,
            static fn (MinistryEvent $e): bool => $e->toResponseArray()['targetRoles'] === null
                && $e->toResponseArray()['targetMemberIds'] === null
        ));

        return $this->json([
            'events' => array_map(static fn (MinistryEvent $e): array => $e->toResponseArray(), $publicEvents),
        ]);
    }

    #[Route('/api/admin/events', name: 'api_admin_event_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $admin = $this->adminGuard->requireAdmin($request);
        $data = json_decode($request->getContent(), true) ?? [];
        $result = $this->eventService->createEvent($data, $admin);

        return $this->json(['status' => 'ok', ...$result], Response::HTTP_CREATED);
    }

    #[Route('/api/admin/events/{id}', name: 'api_admin_event_delete', methods: ['DELETE'])]
    public function delete(int $id, Request $request): JsonResponse
    {
        $this->adminGuard->requireAdmin($request);
        $this->eventService->deleteEvent($id);

        return $this->json(['status' => 'deleted']);
    }
}
