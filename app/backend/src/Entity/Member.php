<?php

namespace App\Entity;

use App\Repository\MemberRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: MemberRepository::class)]
#[ORM\Table(name: 'members')]
#[ORM\UniqueConstraint(name: 'uniq_members_email', columns: ['email'])]
#[ORM\Index(name: 'idx_members_role', columns: ['role'])]
class Member
{
    public const STATUS_ACTIVE = 'active';
    public const STATUS_ADMIN = 'admin';
    public const STATUS_SUSPENDED = 'suspended';

    /** @var list<string> */
    public const ALLOWED_STATUSES = [
        self::STATUS_ACTIVE,
        self::STATUS_ADMIN,
        self::STATUS_SUSPENDED,
    ];

    #[ORM\Id, ORM\GeneratedValue, ORM\Column(type: Types::INTEGER, options: ['unsigned' => true])]
    private ?int $id = null;

    #[ORM\Column(name: 'full_name', length: 180)]
    private string $fullName;
    #[ORM\Column(length: 190)]
    private string $email;
    #[ORM\Column(name: 'password_hash', length: 255, nullable: true)]
    private ?string $passwordHash = null;
    #[ORM\Column(length: 50, nullable: true)]
    private ?string $phone = null;
    #[ORM\Column(length: 80, options: ['default' => 'Bénévole'])]
    private string $role = 'Bénévole';
    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $motivation = null;
    #[ORM\Column(name: 'avatar_url', type: Types::TEXT, nullable: true)]
    private ?string $avatarUrl = null;
    #[ORM\Column(length: 30, options: ['default' => 'active'])]
    private string $status = 'active';
    #[ORM\Column(name: 'email_verified_at', type: Types::DATETIME_IMMUTABLE, nullable: true)]
    private ?\DateTimeImmutable $emailVerifiedAt = null;
    #[ORM\Column(name: 'created_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $createdAt;
    #[ORM\Column(name: 'updated_at', type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $updatedAt;

    /** @var Collection<int, Donation> */
    #[ORM\OneToMany(mappedBy: 'member', targetEntity: Donation::class)]
    private Collection $donations;

    /** @var Collection<int, ContactMessage> */
    #[ORM\OneToMany(mappedBy: 'member', targetEntity: ContactMessage::class)]
    private Collection $contactMessages;

    public function __construct(string $fullName, string $email)
    {
        $this->fullName = $fullName;
        $this->email = $email;
        $this->createdAt = new \DateTimeImmutable();
        $this->updatedAt = new \DateTimeImmutable();
        $this->donations = new ArrayCollection();
        $this->contactMessages = new ArrayCollection();
    }

    public function getId(): ?int { return $this->id; }
    public function getFullName(): string { return $this->fullName; }
    public function getEmail(): string { return $this->email; }
    public function getRole(): string { return $this->role; }
    public function getPasswordHash(): ?string { return $this->passwordHash; }
    public function hasAccount(): bool { return !empty($this->passwordHash); }

    public function isEmailVerified(): bool
    {
        return $this->emailVerifiedAt !== null;
    }

    public function markEmailVerified(): void
    {
        if ($this->emailVerifiedAt === null) {
            $this->emailVerifiedAt = new \DateTimeImmutable();
            $this->updatedAt = new \DateTimeImmutable();
        }
    }

    public function getStatus(): string
    {
        return $this->status;
    }

    public function isSuspended(): bool
    {
        return $this->status === self::STATUS_SUSPENDED;
    }

    public function isAdmin(): bool
    {
        return $this->status === self::STATUS_ADMIN;
    }

    public function setStatus(string $status): void
    {
        if (!in_array($status, self::ALLOWED_STATUSES, true)) {
            throw new \InvalidArgumentException(sprintf('Statut membre invalide : "%s".', $status));
        }

        $this->status = $status;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function setAdmin(bool $isAdmin): void
    {
        $this->setStatus($isAdmin ? self::STATUS_ADMIN : self::STATUS_ACTIVE);
    }

    public function setRole(string $role): void
    {
        $this->role = trim($role) ?: 'Bénévole';
        $this->updatedAt = new \DateTimeImmutable();
    }

    /**
     * Remplace le hachage du mot de passe. Toute modification invalide les
     * jetons JWT émis précédemment (cf. `MemberTokenService`).
     */
    public function changePasswordHash(string $passwordHash): void
    {
        $this->passwordHash = $passwordHash;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function setAvatarUrl(?string $avatarUrl): void
    {
        $this->avatarUrl = $avatarUrl !== null && trim($avatarUrl) !== '' ? trim($avatarUrl) : null;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function updateProfile(string $fullName, string $role, ?string $phone, ?string $motivation, ?string $passwordHash): void
    {
        $this->fullName = $fullName;
        $this->role = $role;
        $this->phone = $phone ?? $this->phone;
        $this->motivation = $motivation ?? $this->motivation;
        $this->passwordHash = $passwordHash ?? $this->passwordHash;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function toPublicArray(): array
    {
        return [
            'id' => (int) $this->id,
            'fullName' => $this->fullName,
            'email' => $this->email,
            'phone' => $this->phone,
            'role' => $this->role,
            'motivation' => $this->motivation,
            'avatarUrl' => $this->avatarUrl,
            'hasAccount' => !empty($this->passwordHash),
            'emailVerified' => $this->isEmailVerified(),
            'isAdmin' => $this->isAdmin(),
            'status' => $this->status,
            'createdAt' => $this->createdAt->format('Y-m-d H:i:s'),
        ];
    }
}
