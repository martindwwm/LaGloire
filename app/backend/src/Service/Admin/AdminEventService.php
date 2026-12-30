<?php

declare(strict_types=1);

namespace App\Service\Admin;

use App\Entity\Member;
use App\Entity\MinistryEvent;
use App\Exception\ApiException;
use App\Service\Notification\MemberNotificationService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Service métier de gestion des événements : validation, ciblage d'audience,
 * notifications ciblées aux membres et diffusion newsletter optionnelle.
 */
final class AdminEventService
{
    /** @var list<string> */
    private const ALLOWED_ROLES = [
        'Bénévole',
        'Adhérent',
        "Membre d'honneur",
    ];

    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly MemberNotificationService $notifications,
        private readonly AdminNewsletterService $newsletterService,
    ) {
    }

    /**
     * @param array<string, mixed> $data
     * @return array{event: array<string, mixed>, notifiedCount: int, newsletterEmailSent: bool, newsletterSentCount: int}
     */
    public function createEvent(array $data, Member $admin): array
    {
        $title = trim((string) ($data['title'] ?? ''));
        $description = trim((string) ($data['description'] ?? ''));
        $location = trim((string) ($data['location'] ?? ''));
        $eventDateRaw = trim((string) ($data['eventDate'] ?? ''));
        $linkUrl = trim((string) ($data['linkUrl'] ?? ''));
        $includeInNewsletter = array_key_exists('includeInNewsletter', $data)
            ? (bool) $data['includeInNewsletter']
            : true;
        $sendNewsletterEmail = $includeInNewsletter && (bool) ($data['sendNewsletterEmail'] ?? false);

        if (mb_strlen($title) < 3) {
            throw new ApiException('Le titre doit contenir au moins 3 caractères.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }
        if (mb_strlen($location) < 2) {
            throw new ApiException('Veuillez préciser le lieu ou le format (ex. Paris / En ligne).', Response::HTTP_UNPROCESSABLE_ENTITY);
        }
        if (mb_strlen($description) < 10) {
            throw new ApiException('La description doit contenir au moins 10 caractères.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        try {
            $eventDate = new \DateTimeImmutable($eventDateRaw);
        } catch (\Throwable) {
            throw new ApiException('Date d’événement invalide.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        if ($linkUrl !== '' && !filter_var($linkUrl, FILTER_VALIDATE_URL)) {
            throw new ApiException('Le lien fourni n’est pas une URL valide.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        [$targetRoles, $targetMemberIds] = $this->parseAudience($data);

        $event = new MinistryEvent(
            $title,
            $description,
            $location,
            $eventDate,
            $linkUrl ?: null,
            $targetRoles,
            $targetMemberIds,
            $includeInNewsletter
        );
        $this->em->persist($event);

        $notifiedCount = $this->notifyTargetedMembers($event, $title, $eventDate, $location);
        $this->em->flush();

        $newsletterEmailSent = false;
        $newsletterSentCount = 0;

        if ($sendNewsletterEmail) {
            $bodyLines = [
                sprintf('Date : %s', $eventDate->format('d/m/Y à H:i')),
                sprintf('Lieu : %s', $location),
                '',
                $description,
            ];
            if ($linkUrl !== '') {
                $bodyLines[] = '';
                $bodyLines[] = sprintf('Lien : %s', $linkUrl);
            }

            try {
                $broadcast = $this->newsletterService->broadcastNewsletter(
                    sprintf('Événement : %s', $title),
                    implode("\n", $bodyLines),
                    $admin->getFullName()
                );
                $event->markNewsletterSent();
                $this->em->flush();
                $newsletterEmailSent = true;
                $newsletterSentCount = (int) ($broadcast['sentCount'] ?? 0);
            } catch (ApiException) {
                // L'événement reste créé et affiché dans la newsletter même s'il n'y a aucun abonné actif
            }
        }

        return [
            'event' => $event->toResponseArray(),
            'notifiedCount' => $notifiedCount,
            'newsletterEmailSent' => $newsletterEmailSent,
            'newsletterSentCount' => $newsletterSentCount,
        ];
    }

    public function deleteEvent(int $id): void
    {
        $event = $this->em->getRepository(MinistryEvent::class)->find($id);
        if (!$event instanceof MinistryEvent) {
            throw new ApiException('Événement introuvable.', Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($event);
        $this->em->flush();
    }

    /**
     * @param array<string, mixed> $data
     * @return array{0: list<string>|null, 1: list<int>|null}
     */
    private function parseAudience(array $data): array
    {
        $mode = (string) ($data['audienceMode'] ?? 'all');
        if ($mode === 'all') {
            return [null, null];
        }

        if ($mode === 'roles') {
            $rawRoles = is_array($data['targetRoles'] ?? null) ? $data['targetRoles'] : [];
            $roles = array_values(array_unique(array_filter(
                array_map(static fn (mixed $r): string => trim((string) $r), $rawRoles),
                static fn (string $r): bool => in_array($r, self::ALLOWED_ROLES, true)
            )));
            if ($roles === []) {
                throw new ApiException('Sélectionnez au moins un statut / engagement.', Response::HTTP_UNPROCESSABLE_ENTITY);
            }

            return [$roles, null];
        }

        if ($mode === 'members') {
            $rawIds = is_array($data['targetMemberIds'] ?? null) ? $data['targetMemberIds'] : [];
            $ids = array_values(array_unique(array_filter(
                array_map(static fn (mixed $id): int => (int) $id, $rawIds),
                static fn (int $id): bool => $id > 0
            )));
            if ($ids === []) {
                throw new ApiException('Sélectionnez au moins un membre destinataire.', Response::HTTP_UNPROCESSABLE_ENTITY);
            }

            return [null, $ids];
        }

        return [null, null];
    }

    private function notifyTargetedMembers(
        MinistryEvent $event,
        string $title,
        \DateTimeImmutable $eventDate,
        string $location,
    ): int {
        /** @var list<Member> $activeMembers */
        $activeMembers = $this->em->getRepository(Member::class)->findBy([
            'status' => Member::STATUS_ACTIVE,
        ]);

        $count = 0;
        foreach ($activeMembers as $member) {
            if (!$event->isVisibleTo($member)) {
                continue;
            }
            $this->notifications->notify(
                $member,
                'event_published',
                'calendar',
                sprintf('Nouvel événement : %s', $title),
                sprintf('%s · %s', $eventDate->format('d/m/Y H:i'), $location),
                'resources'
            );
            $count++;
        }

        return $count;
    }
}
