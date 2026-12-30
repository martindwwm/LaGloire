<?php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'newsletter_subscribers')]
#[ORM\UniqueConstraint(name: 'uniq_newsletter_email', columns: ['email'])]
class NewsletterSubscriber
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Member::class)]
    #[ORM\JoinColumn(name: 'member_id', referencedColumnName: 'id', nullable: true, onDelete: 'SET NULL')]
    private ?Member $member = null;

    #[ORM\Column(length: 190)]
    private string $email;

    #[ORM\Column(name: 'is_active', type: Types::BOOLEAN, options: ['default' => true])]
    private bool $isActive = true;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $createdAt;

    public function __construct(string $email, ?Member $member = null)
    {
        $this->email = strtolower(trim($email));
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

    public function isActive(): bool
    {
        return $this->isActive;
    }

    public function setActive(bool $active, ?Member $member = null): void
    {
        $this->isActive = $active;
        if ($member !== null && $this->member === null) {
            $this->member = $member;
        }
    }

    public function activate(?Member $member = null): void
    {
        $this->setActive(true, $member);
    }

    public function toResponseArray(): array
    {
        return [
            'id' => (int) $this->id,
            'email' => $this->email,
            'memberId' => $this->member?->getId(),
            'subscribed' => $this->isActive,
            'subscribedAt' => $this->createdAt->format('Y-m-d H:i:s'),
        ];
    }
}
