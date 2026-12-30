<?php

declare(strict_types=1);

namespace App\Service\Admin;

use App\Entity\ContactMessage;
use App\Exception\ApiException;
use App\Service\Mail\PastoralReplyMailer;
use App\Service\Notification\MemberNotificationService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Opérations d'administration sur les requêtes de prière et messages de contact.
 */
final class AdminMessageService
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly PastoralReplyMailer $replyMailer,
        private readonly MemberNotificationService $notifications,
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function replyToMessage(int $id, string $replyText, string $adminName): array
    {
        $msg = $this->findMessageOrFail($id);
        $trimmedReply = trim($replyText);
        if (mb_strlen($trimmedReply) < 3) {
            throw new ApiException('Veuillez saisir une réponse avant l’envoi.', Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $this->replyMailer->sendReply($msg, $trimmedReply, $adminName);
        $msg->recordReply($trimmedReply, $adminName);

        $excerpt = mb_strlen($trimmedReply) > 110
            ? mb_substr($trimmedReply, 0, 110) . '…'
            : $trimmedReply;

        $this->notifications->notifyMemberOrEmail(
            $msg->getMember(),
            $msg->getEmail(),
            'message_replied',
            'prayerSent',
            sprintf('Réponse pastorale de %s', $adminName),
            $excerpt,
            'prayers'
        );

        $this->em->flush();

        return $msg->toHistoryArray();
    }

    /**
     * @return array<string, mixed>
     */
    public function toggleMessageStatus(int $id): array
    {
        $msg = $this->findMessageOrFail($id);
        $nextStatus = $msg->getStatus() === 'answered' ? 'new' : 'answered';
        $msg->setStatus($nextStatus);

        $statusBody = $nextStatus === 'answered'
            ? 'Votre demande de prière / message a été marqué comme traité par un administrateur.'
            : 'Votre demande de prière / message a été remis en attente de suivi.';

        $this->notifications->notifyMemberOrEmail(
            $msg->getMember(),
            $msg->getEmail(),
            'message_status',
            'prayerSent',
            'Suivi de votre demande de prière',
            $statusBody,
            'prayers'
        );

        $this->em->flush();

        return $msg->toHistoryArray();
    }

    public function deleteMessage(int $id): void
    {
        $msg = $this->findMessageOrFail($id);

        $this->notifications->notifyMemberOrEmail(
            $msg->getMember(),
            $msg->getEmail(),
            'message_deleted',
            'prayerSent',
            'Requête archivée par l’administration',
            'Une de vos demandes de prière ou messages a été retirée par un administrateur.',
            'prayers'
        );

        $this->em->remove($msg);
        $this->em->flush();
    }

    private function findMessageOrFail(int $id): ContactMessage
    {
        $msg = $this->em->getRepository(ContactMessage::class)->find($id);
        if (!$msg instanceof ContactMessage) {
            throw new ApiException('Message introuvable.', Response::HTTP_NOT_FOUND);
        }

        return $msg;
    }
}
