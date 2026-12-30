<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Table des notifications persistées envoyées aux membres suite aux interactions administrateur.
 */
final class Version20261229152000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create member_notifications table for persisted member alerts';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE member_notifications (
            id INT UNSIGNED AUTO_INCREMENT NOT NULL,
            member_id INT UNSIGNED NOT NULL,
            type VARCHAR(60) NOT NULL,
            icon VARCHAR(30) DEFAULT \'verified\' NOT NULL,
            title VARCHAR(180) NOT NULL,
            body LONGTEXT NOT NULL,
            target_tab VARCHAR(40) DEFAULT \'overview\' NOT NULL,
            is_read TINYINT(1) DEFAULT 0 NOT NULL,
            created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            INDEX idx_member_notifications_member_created (member_id, created_at),
            PRIMARY KEY(id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('ALTER TABLE member_notifications
            ADD CONSTRAINT FK_member_notifications_member
            FOREIGN KEY (member_id) REFERENCES members (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE member_notifications DROP FOREIGN KEY FK_member_notifications_member');
        $this->addSql('DROP TABLE member_notifications');
    }
}
