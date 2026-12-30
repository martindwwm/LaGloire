<?php

namespace App\Entity;

use App\Repository\ContactRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ContactRepository::class)]
#[ORM\Table(name: 'contact_messages')]
#[ORM\Index(name: 'idx_contact_email', columns: ['email'])]
class ContactMessage
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Member::class, inversedBy: 'contactMessages')]
    #[ORM\JoinColumn(name: 'member_id', referencedColumnName: 'id', nullable: true, onDelete: 'SET NULL')]
    private ?Member $member = null;

    #[ORM\Column(length: 180)]
    private string $name;

    #[ORM\Column(length: 190)]
    private string $email;

    #[ORM\Column(type: Types::TEXT)]
    private string $message;

    #[ORM\Column(length: 30, options: ['default' => 'new'])]
    private string $status = 'new';

    #[ORM\Column(name: 'admin_reply', type: Types::TEXT, nullable: true)]
    private ?string $adminReply = null;

    #[ORM\Column(name: 'replied_by', length: 180, nullable: true)]
    private ?string $repliedBy = null;

    #[ORM\Column(name: 'replied_at', type: Types::DATETIME_IMMUTABLE, nullable: true)]
    private ?\DateTimeImmutable $repliedAt = null;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $createdAt;

    public function __construct(string $name, string $email, string $message, ?Member $member = null)
    {
        $this->name = trim($name);
        $this->email = strtolower(trim($email));
        $this->message = trim($message);
        $this->member = $member;
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getMember(): ?Member
    {
        return $this->member;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getMessage(): string
    {
        return $this->message;
    }

    public function getStatus(): string
    {
        return $this->status;
    }

    public function setStatus(string $status): void
    {
        $this->status = $status;
    }

    public function recordReply(string $replyText, string $adminName): void
    {
        $this->adminReply = trim($replyText);
        $this->repliedBy = trim($adminName);
        $this->repliedAt = new \DateTimeImmutable();
        $this->status = 'answered';
    }

    public function belongsToMember(Member $member): bool
    {
        return $this->member?->getId() === $member->getId() || $this->email === $member->getEmail();
    }

    public function toResponseArray(): array
    {
        return [
            'id' => (int) $this->id,
            'memberId' => $this->member?->getId(),
            'status' => 'received',
            'createdAt' => $this->createdAt->format(DATE_ATOM),
        ];
    }

    public function toHistoryArray(): array
    {
        return [
            'id' => (int) $this->id,
            'memberId' => $this->member?->getId(),
            'memberRole' => $this->member?->getRole(),
            'name' => $this->name,
            'email' => $this->email,
            'message' => $this->message,
            'status' => $this->status,
            'adminReply' => $this->adminReply,
            'repliedBy' => $this->repliedBy,
            'repliedAt' => $this->repliedAt?->format('Y-m-d H:i:s'),
            'createdAt' => $this->createdAt->format('Y-m-d H:i:s'),
        ];
    }
}
