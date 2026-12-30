<?php

declare(strict_types=1);

namespace App\Repository;

use App\Entity\Member;
use App\Entity\MemberNotification;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<MemberNotification>
 */
class MemberNotificationRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, MemberNotification::class);
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function findRecentForMember(Member $member, int $limit = 40): array
    {
        $items = $this->createQueryBuilder('n')
            ->where('n.member = :member')
            ->setParameter('member', $member)
            ->orderBy('n.createdAt', 'DESC')
            ->addOrderBy('n.id', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();

        return array_map(
            static fn (MemberNotification $n): array => $n->toResponseArray(),
            $items
        );
    }

    public function markRead(int $id, Member $member): bool
    {
        $notification = $this->find($id);
        if (
            !$notification instanceof MemberNotification
            || $notification->getMember()->getId() !== $member->getId()
        ) {
            return false;
        }

        if (!$notification->isRead()) {
            $notification->markAsRead();
            $this->getEntityManager()->flush();
        }

        return true;
    }

    public function markAllRead(Member $member): void
    {
        $this->createQueryBuilder('n')
            ->update()
            ->set('n.isRead', ':read')
            ->where('n.member = :member')
            ->andWhere('n.isRead = :unread')
            ->setParameter('read', true)
            ->setParameter('unread', false)
            ->setParameter('member', $member)
            ->getQuery()
            ->execute();
    }
}
