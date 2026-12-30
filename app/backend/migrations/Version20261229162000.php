<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Persiste la réponse pastorale/administrative directement sur la requête de prière
 * afin qu'elle soit consultable dans l'historique du membre et dans la console admin.
 */
final class Version20261229162000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add admin_reply, replied_by and replied_at columns to contact_messages';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE contact_messages
            ADD admin_reply LONGTEXT DEFAULT NULL,
            ADD replied_by VARCHAR(180) DEFAULT NULL,
            ADD replied_at DATETIME DEFAULT NULL COMMENT \'(DC2Type:datetime_immutable)\'');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE contact_messages
            DROP admin_reply,
            DROP replied_by,
            DROP replied_at');
    }
}
