<?php

declare(strict_types=1);

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'newsletter_campaigns')]
class NewsletterCampaign
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\Column(length: 180)]
    private string $subject;

    #[ORM\Column(type: Types::TEXT)]
    private string $message;

    #[ORM\Column(name: 'sent_by', length: 180)]
    private string $sentBy;

    #[ORM\Column(name: 'sent_count', type: Types::INTEGER, options: ['unsigned' => true, 'default' => 0])]
    private int $sentCount = 0;

    #[ORM\Column(name: 'failed_count', type: Types::INTEGER, options: ['unsigned' => true, 'default' => 0])]
    private int $failedCount = 0;

    #[ORM\Column(name: 'sent_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $sentAt;

    public function __construct(
        string $subject,
        string $message,
        string $sentBy,
        int $sentCount,
        int $failedCount = 0,
    ) {
        $this->subject = trim($subject);
        $this->message = trim($message);
        $this->sentBy = trim($sentBy);
        $this->sentCount = max(0, $sentCount);
        $this->failedCount = max(0, $failedCount);
        $this->sentAt = new \DateTimeImmutable();
    }

    /**
     * @return array<string, mixed>
     */
    public function toResponseArray(): array
    {
        return [
            'id' => (int) $this->id,
            'subject' => $this->subject,
            'message' => $this->message,
            'sentBy' => $this->sentBy,
            'sentCount' => $this->sentCount,
            'failedCount' => $this->failedCount,
            'sentAt' => $this->sentAt->format('Y-m-d H:i:s'),
        ];
    }
}
