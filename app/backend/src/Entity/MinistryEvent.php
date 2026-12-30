<?php

declare(strict_types=1);

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'ministry_events')]
#[ORM\Index(name: 'idx_ministry_events_date', columns: ['event_date'])]
class MinistryEvent
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\Column(length: 180)]
    private string $title;

    #[ORM\Column(type: Types::TEXT)]
    private string $description;

    #[ORM\Column(length: 180)]
    private string $location;

    #[ORM\Column(name: 'event_date', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $eventDate;

    #[ORM\Column(name: 'link_url', length: 255, nullable: true)]
    private ?string $linkUrl = null;

    /** @var list<string>|null */
    #[ORM\Column(name: 'target_roles', type: Types::JSON, nullable: true)]
    private ?array $targetRoles = null;

    /** @var list<int>|null */
    #[ORM\Column(name: 'target_member_ids', type: Types::JSON, nullable: true)]
    private ?array $targetMemberIds = null;

    #[ORM\Column(name: 'include_in_newsletter', type: Types::BOOLEAN, options: ['default' => true])]
    private bool $includeInNewsletter = true;

    #[ORM\Column(name: 'newsletter_sent', type: Types::BOOLEAN, options: ['default' => false])]
    private bool $newsletterSent = false;

    #[ORM\Column(name: 'created_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $createdAt;

    /**
     * @param list<string>|null $targetRoles
     * @param list<int>|null $targetMemberIds
     */
    public function __construct(
        string $title,
        string $description,
        string $location,
        \DateTimeImmutable $eventDate,
        ?string $linkUrl = null,
        ?array $targetRoles = null,
        ?array $targetMemberIds = null,
        bool $includeInNewsletter = true,
    ) {
        $this->title = trim($title);
        $this->description = trim($description);
        $this->location = trim($location);
        $this->eventDate = $eventDate;
        $this->linkUrl = $linkUrl !== null && trim($linkUrl) !== '' ? trim($linkUrl) : null;
        $this->targetRoles = $targetRoles !== null && $targetRoles !== [] ? array_values($targetRoles) : null;
        $this->targetMemberIds = $targetMemberIds !== null && $targetMemberIds !== [] ? array_values($targetMemberIds) : null;
        $this->includeInNewsletter = $includeInNewsletter;
        $this->createdAt = new \DateTimeImmutable();
    }

    public function markNewsletterSent(): void
    {
        $this->newsletterSent = true;
    }

    public function isVisibleTo(Member $member): bool
    {
        if ($this->targetRoles === null && $this->targetMemberIds === null) {
            return true;
        }
        if ($this->targetMemberIds !== null && in_array((int) $member->getId(), $this->targetMemberIds, true)) {
            return true;
        }
        if ($this->targetRoles !== null && in_array($member->getRole(), $this->targetRoles, true)) {
            return true;
        }

        return false;
    }

    /**
     * @return array<string, mixed>
     */
    public function toResponseArray(): array
    {
        return [
            'id' => (int) $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'location' => $this->location,
            'eventDate' => $this->eventDate->format('Y-m-d H:i'),
            'linkUrl' => $this->linkUrl,
            'targetRoles' => $this->targetRoles,
            'targetMemberIds' => $this->targetMemberIds,
            'includeInNewsletter' => $this->includeInNewsletter,
            'newsletterSent' => $this->newsletterSent,
            'createdAt' => $this->createdAt->format('Y-m-d H:i:s'),
        ];
    }
}
