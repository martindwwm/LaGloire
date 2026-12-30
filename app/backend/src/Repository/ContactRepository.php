<?php

namespace App\Repository;

use App\Entity\ContactMessage;
use App\Entity\Member;
use App\Entity\NewsletterSubscriber;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ContactMessage>
 */
class ContactRepository extends ServiceEntityRepository
{
    public function __construct(
        ManagerRegistry $registry,
        private readonly MemberRepository $members,
    ) {
        parent::__construct($registry, ContactMessage::class);
    }

    public function createMessage(string $name, string $email, string $message, ?Member $authenticatedMember = null): array
    {
        $normalizedEmail = strtolower(trim($email));
        $member = $authenticatedMember ?? $this->members->findByEmail($normalizedEmail);
        $entity = new ContactMessage($name, $normalizedEmail, $message, $member);
        $em = $this->getEntityManager();
        $em->persist($entity);
        $em->flush();

        return $entity->toResponseArray();
    }

    public function subscribeNewsletter(string $email, ?Member $authenticatedMember = null, bool $active = true): array
    {
        $normalizedEmail = strtolower(trim($email));
        $member = $authenticatedMember ?? $this->members->findByEmail($normalizedEmail);
        $em = $this->getEntityManager();
        $subscriber = $em->getRepository(NewsletterSubscriber::class)->findOneBy(['email' => $normalizedEmail])
            ?? new NewsletterSubscriber($normalizedEmail, $member);
        $subscriber->setActive($active, $member);
        $em->persist($subscriber);
        $em->flush();

        return $subscriber->toResponseArray();
    }

    public function isMemberSubscribed(Member $member): bool
    {
        $sub = $this->getEntityManager()->getRepository(NewsletterSubscriber::class)->findOneBy(['email' => $member->getEmail()]);

        return $sub !== null && $sub->isActive();
    }

    public function findHistoryForMember(Member $member): array
    {
        $items = $this->createQueryBuilder('c')
            ->where('c.member = :member OR c.email = :email')
            ->setParameter('member', $member)
            ->setParameter('email', $member->getEmail())
            ->orderBy('c.createdAt', 'DESC')
            ->getQuery()->getResult();

        return array_map(static fn (ContactMessage $c): array => $c->toHistoryArray(), $items);
    }

    public function togglePrayerAnswered(int $id, Member $member): ?array
    {
        $entity = $this->find($id);
        if (!$entity instanceof ContactMessage || !$entity->belongsToMember($member)) {
            return null;
        }
        $entity->setStatus($entity->getStatus() === 'answered' ? 'new' : 'answered');
        $this->getEntityManager()->flush();

        return $entity->toHistoryArray();
    }

    public function deletePrayerForMember(int $id, Member $member): bool
    {
        $entity = $this->find($id);
        if (!$entity instanceof ContactMessage || !$entity->belongsToMember($member)) {
            return false;
        }
        $em = $this->getEntityManager();
        $em->remove($entity);
        $em->flush();

        return true;
    }
}
