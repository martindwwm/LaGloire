<?php

declare(strict_types=1);

namespace App\Service\Notification;

use App\Entity\Member;
use App\Entity\MemberNotification;
use App\Repository\MemberRepository;
use Doctrine\ORM\EntityManagerInterface;

/**
 * Enregistre les notifications destinées aux membres lors d'interactions administrateur.
 */
final class MemberNotificationService
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly MemberRepository $members,
    ) {
    }

    public function notify(
        Member $member,
        string $type,
        string $icon,
        string $title,
        string $body,
        string $targetTab = 'overview',
    ): MemberNotification {
        $notification = new MemberNotification($member, $type, $icon, $title, $body, $targetTab);
        $this->em->persist($notification);

        return $notification;
    }

    public function notifyMemberOrEmail(
        ?Member $member,
        ?string $email,
        string $type,
        string $icon,
        string $title,
        string $body,
        string $targetTab = 'overview',
    ): ?MemberNotification {
        $target = $member;
        if ($target === null && $email !== null && trim($email) !== '') {
            $target = $this->members->findByEmail(strtolower(trim($email)));
        }

        if ($target === null) {
            return null;
        }

        return $this->notify($target, $type, $icon, $title, $body, $targetTab);
    }
}
