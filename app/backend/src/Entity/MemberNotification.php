<?php

declare(strict_types=1);

namespace App\Entity;

use App\Repository\MemberNotificationRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: MemberNotificationRepository::class)]
#[ORM\Table(name: 'member_notifications')]
#[ORM\Index(name: 'idx_member_notifications_member_created', columns: ['member_id', 'created_at'])]
class MemberNotification
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Member::class)]
    #[ORM\JoinColumn(name: 'member_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private Member $member;

    #[ORM\Column(length: 60)]
    private string $type;

    #[ORM\Column(length: 30, options: ['default' => 'verified'])]
    private string $icon = 'verified';

    #[ORM\Column(length: 180)]
    private string $title;

    #[ORM\Column(type: Types::TEXT)]
    private string $body;

    #[ORM\Column(name: 'target_tab', length: 40, options: ['default' => 'overview'])]
    private string $targetTab = 'overview';

    #[ORM\Column(name: 'is_read', type: Types::BOOLEAN, options: ['default' => false])]
    private bool $isRead = false;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $createdAt;

    public function __construct(
        Member $member,
        string $type,
        string $icon,
        string $title,
        string $body,
        string $targetTab = 'overview',
    ) {
        $this->member = $member;
        $this->type = trim($type);
        $this->icon = trim($icon) ?: 'verified';
        $this->title = trim($title);
        $this->body = trim($body);
        $this->targetTab = trim($targetTab) ?: 'overview';
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getMember(): Member
    {
        return $this->member;
    }

    public function isRead(): bool
    {
        return $this->isRead;
    }

    public function markAsRead(): void
    {
        $this->isRead = true;
    }

    /**
     * @return array<string, mixed>
     */
    public function toResponseArray(): array
    {
        return [
            'id' => (int) $this->id,
            'type' => $this->type,
            'icon' => $this->icon,
            'title' => $this->title,
            'body' => $this->body,
            'targetTab' => $this->targetTab,
            'isRead' => $this->isRead,
            'createdAt' => $this->createdAt->format('Y-m-d H:i:s'),
        ];
    }
}
