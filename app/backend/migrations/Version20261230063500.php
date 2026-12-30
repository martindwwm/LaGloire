<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Aligne les colonnes DATETIME sur les métadonnées DBAL 4 (suppression des anciens commentaires DC2Type).
 */
final class Version20261230063500 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Sync DATETIME columns with DBAL 4 mapping metadata';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE members CHANGE email_verified_at email_verified_at DATETIME DEFAULT NULL');
        $this->addSql('ALTER TABLE contact_messages CHANGE replied_at replied_at DATETIME DEFAULT NULL');
        $this->addSql('ALTER TABLE newsletter_campaigns CHANGE sent_at sent_at DATETIME NOT NULL');
        $this->addSql('ALTER TABLE member_notifications CHANGE created_at created_at DATETIME NOT NULL');
        $this->addSql('ALTER TABLE ministry_events CHANGE event_date event_date DATETIME NOT NULL, CHANGE created_at created_at DATETIME NOT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql("ALTER TABLE members CHANGE email_verified_at email_verified_at DATETIME DEFAULT NULL COMMENT '(DC2Type:datetime_immutable)'");
        $this->addSql("ALTER TABLE contact_messages CHANGE replied_at replied_at DATETIME DEFAULT NULL COMMENT '(DC2Type:datetime_immutable)'");
        $this->addSql("ALTER TABLE newsletter_campaigns CHANGE sent_at sent_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)'");
        $this->addSql("ALTER TABLE member_notifications CHANGE created_at created_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)'");
        $this->addSql("ALTER TABLE ministry_events CHANGE event_date event_date DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)', CHANGE created_at created_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)'");
    }
}
