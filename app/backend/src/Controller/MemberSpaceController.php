<?php

namespace App\Controller;

use App\Entity\MinistryEvent;
use App\Repository\ContactRepository;
use App\Repository\DonationRepository;
use App\Repository\MemberNotificationRepository;
use App\Security\RequestMemberResolver;
use App\Service\MinistrySettingsService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/member')]
class MemberSpaceController extends AbstractController
{
    public function __construct(
        private readonly DonationRepository $donations,
        private readonly ContactRepository $contacts,
        private readonly MemberNotificationRepository $notifications,
        private readonly RequestMemberResolver $memberResolver,
        private readonly MinistrySettingsService $settings,
        private readonly EntityManagerInterface $em,
    ) {
    }

    #[Route('/dashboard', name: 'api_member_dashboard', methods: ['GET'])]
    public function dashboard(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Veuillez vous connecter pour accéder à votre espace membre.'], Response::HTTP_UNAUTHORIZED);
        }

        $donations = $this->donations->findHistoryForMember($member);
        $messages = $this->contacts->findHistoryForMember($member);
        $notifications = $this->notifications->findRecentForMember($member);
        $allEvents = $this->em->getRepository(MinistryEvent::class)->findBy([], ['eventDate' => 'ASC'], 25);
        $events = array_values(array_filter(
            $allEvents,
            static fn (MinistryEvent $e): bool => $e->isVisibleTo($member)
        ));
        $total = array_reduce($donations, static fn (float $s, array $d): float => $s + (float) $d['amount'], 0.0);

        return $this->json([
            'user' => $member->toPublicArray(),
            'dailyWord' => $this->settings->getDailyWord(),
            'newsletterSubscribed' => $this->contacts->isMemberSubscribed($member),
            'stats' => [
                'totalDonated' => round($total, 2),
                'donationCount' => count($donations),
                'prayerCount' => count($messages),
            ],
            'donations' => $donations,
            'messages' => $messages,
            'notifications' => $notifications,
            'events' => array_map(static fn (MinistryEvent $e): array => $e->toResponseArray(), $events),
        ]);
    }

    #[Route('/notifications/{id}/read', name: 'api_member_notification_read', methods: ['PATCH'])]
    public function markNotificationRead(int $id, Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }
        if (!$this->notifications->markRead($id, $member)) {
            return $this->json(['message' => 'Notification introuvable.'], Response::HTTP_NOT_FOUND);
        }

        return $this->json(['status' => 'ok']);
    }

    #[Route('/notifications/read-all', name: 'api_member_notifications_read_all', methods: ['PATCH'])]
    public function markAllNotificationsRead(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }

        $this->notifications->markAllRead($member);

        return $this->json(['status' => 'ok']);
    }

    #[Route('/prayer', name: 'api_member_prayer_create', methods: ['POST'])]
    public function submitPrayer(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }

        $message = trim((string) ((json_decode($request->getContent(), true) ?? [])['message'] ?? ''));
        if (mb_strlen($message) < 10) {
            return $this->json(['message' => 'Votre sujet de prière doit contenir au moins 10 caractères.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        return $this->json(
            $this->contacts->createMessage($member->getFullName(), $member->getEmail(), $message, $member),
            Response::HTTP_CREATED
        );
    }

    #[Route('/prayer/{id}/status', name: 'api_member_prayer_status', methods: ['PATCH'])]
    public function togglePrayerStatus(int $id, Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }
        if (!$updated = $this->contacts->togglePrayerAnswered($id, $member)) {
            return $this->json(['message' => 'Requête introuvable.'], Response::HTTP_NOT_FOUND);
        }

        return $this->json($updated);
    }

    #[Route('/prayer/{id}', name: 'api_member_prayer_delete', methods: ['DELETE'])]
    public function deletePrayer(int $id, Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }
        if (!$this->contacts->deletePrayerForMember($id, $member)) {
            return $this->json(['message' => 'Requête introuvable.'], Response::HTTP_NOT_FOUND);
        }

        return $this->json(['status' => 'deleted']);
    }
}
