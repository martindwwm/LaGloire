<?php

declare(strict_types=1);

namespace App\Service\Admin;

use App\Entity\NewsletterCampaign;
use App\Entity\NewsletterSubscriber;
use App\Exception\ApiException;
use App\Service\Mail\NewsletterBroadcastMailer;
use App\Service\Notification\MemberNotificationService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Opérations d'administration sur les abonnés et la diffusion de la newsletter.
 */
final class AdminNewsletterService
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly NewsletterBroadcastMailer $newsletterMailer,
        private readonly MemberNotificationService $notifications,
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function toggleSubscriber(int $id): array
    {
        $sub = $this->findSubscriberOrFail($id);
        $nextActive = !$sub->isActive();
        $sub->setActive($nextActive);

        $this->notifications->notifyMemberOrEmail(
            $sub->getMember(),
            $sub->getEmail(),
            'newsletter_status',
            'mail',
            'Abonnement newsletter mis à jour',
            $nextActive
                ? 'Un administrateur a réactivé votre abonnement à la lettre spirituelle.'
                : 'Un administrateur a mis en pause votre abonnement à la lettre spirituelle.',
            'profile'
        );

        $this->em->flush();

        return $sub->toResponseArray();
    }

    public function deleteSubscriber(int $id): void
    {
        $sub = $this->findSubscriberOrFail($id);

        $this->notifications->notifyMemberOrEmail(
            $sub->getMember(),
            $sub->getEmail(),
            'newsletter_deleted',
            'mail',
            'Abonnement newsletter retiré',
            'Votre inscription à la lettre spirituelle a été supprimée par un administrateur.',
            'profile'
        );

        $this->em->remove($sub);
        $this->em->flush();
    }

    /**
     * Diffuse un e-mail de newsletter à tous les abonnés actifs et archive la campagne.
     *
     * @return array<string, mixed>
     */
    public function broadcastNewsletter(string $subject, string $message, string $adminName): array
    {
        $cleanSubject = trim($subject);
        $cleanMessage = trim($message);

        if (mb_strlen($cleanSubject) < 3 || mb_strlen($cleanSubject) > 160) {
            throw new ApiException(
                'L’objet du message doit contenir entre 3 et 160 caractères.',
                Response::HTTP_UNPROCESSABLE_ENTITY
            );
        }
        if (mb_strlen($cleanMessage) < 10) {
            throw new ApiException(
                'Le contenu du message doit contenir au moins 10 caractères.',
                Response::HTTP_UNPROCESSABLE_ENTITY
            );
        }

        /** @var list<NewsletterSubscriber> $activeSubscribers */
        $activeSubscribers = $this->em->getRepository(NewsletterSubscriber::class)->findBy([
            'isActive' => true,
        ]);
        if ($activeSubscribers === []) {
            throw new ApiException(
                'Aucun abonné actif à la newsletter pour le moment.',
                Response::HTTP_UNPROCESSABLE_ENTITY
            );
        }

        $excerpt = mb_strlen($cleanMessage) > 110
            ? mb_substr($cleanMessage, 0, 110) . '…'
            : $cleanMessage;

        $sentCount = 0;
        $failedCount = 0;

        foreach ($activeSubscribers as $sub) {
            $member = $sub->getMember();
            $recipientName = $member?->getFullName() ?? 'Cher(e) abonné(e)';

            try {
                $this->newsletterMailer->send(
                    $sub->getEmail(),
                    $recipientName,
                    $cleanSubject,
                    $cleanMessage,
                    $adminName
                );
                $sentCount++;

                $this->notifications->notifyMemberOrEmail(
                    $member,
                    $sub->getEmail(),
                    'newsletter_broadcast',
                    'mail',
                    sprintf('Newsletter : %s', $cleanSubject),
                    $excerpt,
                    'overview'
                );
            } catch (\Throwable) {
                $failedCount++;
            }
        }

        if ($sentCount === 0) {
            throw new ApiException(
                'Impossible d’expédier la newsletter (erreur SMTP).',
                Response::HTTP_BAD_GATEWAY
            );
        }

        $campaign = new NewsletterCampaign($cleanSubject, $cleanMessage, $adminName, $sentCount, $failedCount);
        $this->em->persist($campaign);
        $this->em->flush();

        return [
            'sentCount' => $sentCount,
            'totalActive' => count($activeSubscribers),
            'failedCount' => $failedCount,
            'campaign' => $campaign->toResponseArray(),
        ];
    }

    private function findSubscriberOrFail(int $id): NewsletterSubscriber
    {
        $sub = $this->em->getRepository(NewsletterSubscriber::class)->find($id);
        if (!$sub instanceof NewsletterSubscriber) {
            throw new ApiException('Abonné introuvable.', Response::HTTP_NOT_FOUND);
        }

        return $sub;
    }
}
