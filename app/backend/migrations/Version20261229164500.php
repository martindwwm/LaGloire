<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Ajoute les tables newsletter_campaigns et ministry_events, ainsi que la
 * colonne email_verified_at sur members.
 */
final class Version20261229164500 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add newsletter_campaigns, ministry_events, and members.email_verified_at';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE members
            ADD email_verified_at DATETIME DEFAULT NULL COMMENT \'(DC2Type:datetime_immutable)\'');

        $this->addSql('CREATE TABLE newsletter_campaigns (
            id INT UNSIGNED AUTO_INCREMENT NOT NULL,
            subject VARCHAR(180) NOT NULL,
            message LONGTEXT NOT NULL,
            sent_by VARCHAR(180) NOT NULL,
            sent_count INT UNSIGNED DEFAULT 0 NOT NULL,
            failed_count INT UNSIGNED DEFAULT 0 NOT NULL,
            sent_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            PRIMARY KEY(id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');

        $this->addSql('CREATE TABLE ministry_events (
            id INT UNSIGNED AUTO_INCREMENT NOT NULL,
            title VARCHAR(180) NOT NULL,
            description LONGTEXT NOT NULL,
            location VARCHAR(180) NOT NULL,
            event_date DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            link_url VARCHAR(255) DEFAULT NULL,
            created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            INDEX idx_ministry_events_date (event_date),
            PRIMARY KEY(id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE ministry_events');
        $this->addSql('DROP TABLE newsletter_campaigns');
        $this->addSql('ALTER TABLE members DROP email_verified_at');
    }
}
