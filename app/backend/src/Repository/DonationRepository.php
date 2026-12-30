<?php

namespace App\Repository;

use App\Entity\Donation;
use App\Entity\Member;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Donation>
 */
class DonationRepository extends ServiceEntityRepository
{
    public function __construct(
        ManagerRegistry $registry,
        private readonly MemberRepository $members,
    ) {
        parent::__construct($registry, Donation::class);
    }

    /**
     * Instancie et persiste un don (sans flush : l'appelant maîtrise la transaction).
     *
     * @param array<string, mixed> $payload
     */
    public function createDonation(array $payload, ?Member $authenticatedMember = null): Donation
    {
        $reference = sprintf('LG-%s-%06d', date('Y'), random_int(100000, 999999));
        $donor = is_array($payload['donor'] ?? null) ? $payload['donor'] : [];
        $donorEmail = strtolower(trim((string) ($donor['email'] ?? '')));

        $member = $authenticatedMember ?? ($donorEmail !== '' ? $this->members->findByEmail($donorEmail) : null);

        $donation = new Donation($reference, $payload, $member);
        $this->getEntityManager()->persist($donation);

        return $donation;
    }

    public function findOneByCheckoutSessionId(string $sessionId): ?Donation
    {
        return $this->findOneBy(['stripeCheckoutSessionId' => $sessionId]);
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function findHistoryForMember(Member $member): array
    {
        $items = $this->createQueryBuilder('d')
            ->where('d.member = :member OR d.donorEmail = :email')
            ->setParameter('member', $member)
            ->setParameter('email', $member->getEmail())
            ->orderBy('d.createdAt', 'DESC')
            ->getQuery()
            ->getResult();

        return array_map(static fn (Donation $d): array => $d->toHistoryArray(), $items);
    }
}
