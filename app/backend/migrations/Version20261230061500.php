<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Ajoute le ciblage d'audience (rôles / membres sélectionnés) et l'intégration
 * newsletter sur la table ministry_events.
 */
final class Version20261230061500 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add audience targeting and newsletter flags to ministry_events';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE ministry_events
            ADD target_roles JSON DEFAULT NULL,
            ADD target_member_ids JSON DEFAULT NULL,
            ADD include_in_newsletter TINYINT(1) DEFAULT 1 NOT NULL,
            ADD newsletter_sent TINYINT(1) DEFAULT 0 NOT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE ministry_events
            DROP target_roles,
            DROP target_member_ids,
            DROP include_in_newsletter,
            DROP newsletter_sent');
    }
}
