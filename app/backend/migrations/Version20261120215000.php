<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Promeut le compte de test « Karl » au statut administrateur (`status = 'admin'`).
 */
final class Version20261120215000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Promote Karl user account to admin status';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("UPDATE members SET status = 'admin' WHERE LOWER(full_name) LIKE '%karl%' OR LOWER(email) LIKE '%karl%'");
    }

    public function down(Schema $schema): void
    {
        $this->addSql("UPDATE members SET status = 'active' WHERE status = 'admin' AND (LOWER(full_name) LIKE '%karl%' OR LOWER(email) LIKE '%karl%')");
    }
}
