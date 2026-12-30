<?php

declare(strict_types=1);

namespace App\Service\Admin;

use App\Entity\ContactMessage;
use App\Entity\Donation;
use App\Entity\DonationStatus;
use App\Entity\Member;
use App\Entity\MinistryEvent;
use App\Entity\NewsletterCampaign;
use App\Entity\NewsletterSubscriber;
use App\Service\MinistrySettingsService;
use Doctrine\ORM\EntityManagerInterface;

/**
 * Agrège l'ensemble des données et indicateurs clés de l'Espace Administrateur.
 */
final class AdminDashboardService
{
    private const MAX_ITEMS = 1000;

    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly MinistrySettingsService $settings,
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function getOverview(): array
    {
        $allMembers = $this->em->getRepository(Member::class)->findBy([], ['createdAt' => 'DESC'], self::MAX_ITEMS);
        $donations = $this->em->getRepository(Donation::class)->findBy([], ['createdAt' => 'DESC'], self::MAX_ITEMS);
        $messages = $this->em->getRepository(ContactMessage::class)->findBy([], ['createdAt' => 'DESC'], self::MAX_ITEMS);
        $subscribers = $this->em->getRepository(NewsletterSubscriber::class)->findBy([], ['createdAt' => 'DESC'], self::MAX_ITEMS);
        $campaigns = $this->em->getRepository(NewsletterCampaign::class)->findBy([], ['sentAt' => 'DESC'], 25);
        $events = $this->em->getRepository(MinistryEvent::class)->findBy([], ['eventDate' => 'ASC'], 30);

        $regularMembers = array_values(array_filter(
            $allMembers,
            static fn (Member $m): bool => !$m->isAdmin()
        ));
        $adminCount = count($allMembers) - count($regularMembers);

        // Ne cumule en trésorerie que les dons confirmés (payés via Stripe ou validés manuellement)
        $confirmedStatuses = [DonationStatus::Paid->value, DonationStatus::Verified->value];
        $totalsByCurrency = [];
        foreach ($donations as $d) {
            $arr = $d->toAdminArray();
            if (!in_array($arr['status'], $confirmedStatuses, true)) {
                continue;
            }
            $curr = $arr['currency'];
            $totalsByCurrency[$curr] = round(($totalsByCurrency[$curr] ?? 0.0) + (float) $arr['amount'], 2);
        }

        $pendingMessages = count(array_filter(
            $messages,
            static fn (ContactMessage $c): bool => $c->getStatus() !== 'answered'
        ));
        $activeSubscribers = count(array_filter(
            $subscribers,
            static fn (NewsletterSubscriber $s): bool => $s->isActive()
        ));

        return [
            'dailyWord' => $this->settings->getDailyWord(),
            'stats' => [
                'memberCount' => count($regularMembers),
                'adminCount' => $adminCount,
                'donationCount' => count($donations),
                'totalsByCurrency' => $totalsByCurrency,
                'messageCount' => count($messages),
                'pendingMessageCount' => $pendingMessages,
                'subscriberCount' => $activeSubscribers,
            ],
            'members' => array_map(static fn (Member $m): array => $m->toPublicArray(), $regularMembers),
            'donations' => array_map(static fn (Donation $d): array => $d->toAdminArray(), $donations),
            'messages' => array_map(static fn (ContactMessage $c): array => $c->toHistoryArray(), $messages),
            'subscribers' => array_map(static fn (NewsletterSubscriber $s): array => $s->toResponseArray(), $subscribers),
            'campaigns' => array_map(static fn (NewsletterCampaign $c): array => $c->toResponseArray(), $campaigns),
            'events' => array_map(static fn (MinistryEvent $e): array => $e->toResponseArray(), $events),
        ];
    }
}
