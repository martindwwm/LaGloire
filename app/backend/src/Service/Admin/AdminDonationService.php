<?php

declare(strict_types=1);

namespace App\Service\Admin;

use App\Entity\Donation;
use App\Exception\ApiException;
use App\Repository\DonationRepository;
use App\Service\Notification\MemberNotificationService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Opérations d'administration sur les dons et offrandes (validation, suppression).
 */
final class AdminDonationService
{
    private const ALLOWED_STATUSES = ['registered', 'verified', 'cancelled'];

    private const STATUS_LABELS = [
        'verified' => 'validée ✓',
        'registered' => 'remise en attente',
        'cancelled' => 'annulée',
    ];

    public function __construct(
        private readonly DonationRepository $donations,
        private readonly EntityManagerInterface $em,
        private readonly MemberNotificationService $notifications,
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function updateStatus(int $id, string $status): array
    {
        $donation = $this->findOrFail($id);
        $nextStatus = in_array($status, self::ALLOWED_STATUSES, true) ? $status : 'verified';
        $donation->setStatus($nextStatus);

        $statusLabel = self::STATUS_LABELS[$nextStatus] ?? $nextStatus;
        $this->notifications->notifyMemberOrEmail(
            $donation->getMember(),
            $donation->getDonorEmail(),
            'donation_status',
            'donations',
            sprintf('Offrande %s mise à jour', $donation->getReference()),
            sprintf(
                'Votre offrande de %s %s a été %s par un administrateur.',
                $donation->getAmount(),
                $donation->getCurrency(),
                $statusLabel
            ),
            'donations'
        );

        $this->em->flush();

        return $donation->toAdminArray();
    }

    public function deleteDonation(int $id): void
    {
        $donation = $this->findOrFail($id);

        $this->notifications->notifyMemberOrEmail(
            $donation->getMember(),
            $donation->getDonorEmail(),
            'donation_deleted',
            'donations',
            sprintf('Offrande %s retirée', $donation->getReference()),
            sprintf(
                'L’écriture d’offrande de %s %s (%s) a été supprimée par un administrateur.',
                $donation->getAmount(),
                $donation->getCurrency(),
                $donation->getReference()
            ),
            'donations'
        );

        $this->em->remove($donation);
        $this->em->flush();
    }

    private function findOrFail(int $id): Donation
    {
        $donation = $this->donations->find($id);
        if (!$donation instanceof Donation) {
            throw new ApiException('Don introuvable.', Response::HTTP_NOT_FOUND);
        }

        return $donation;
    }
}
