<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261112174837 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE contact_messages (id INT UNSIGNED AUTO_INCREMENT NOT NULL, name VARCHAR(180) NOT NULL, email VARCHAR(190) NOT NULL, message LONGTEXT NOT NULL, status VARCHAR(30) DEFAULT \'new\' NOT NULL, created_at DATETIME NOT NULL, member_id INT UNSIGNED DEFAULT NULL, INDEX idx_contact_email (email), INDEX IDX_412782017597D3FE (member_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE donations (id INT UNSIGNED AUTO_INCREMENT NOT NULL, reference VARCHAR(40) NOT NULL, donation_type VARCHAR(60) NOT NULL, sacrifice_subtype VARCHAR(60) DEFAULT NULL, frequency VARCHAR(30) DEFAULT \'once\' NOT NULL, amount NUMERIC(12, 2) NOT NULL, currency VARCHAR(10) DEFAULT \'EUR\' NOT NULL, payment_method VARCHAR(40) NOT NULL, donor_name VARCHAR(180) NOT NULL, donor_email VARCHAR(190) NOT NULL, donor_phone VARCHAR(50) DEFAULT NULL, donor_address VARCHAR(255) DEFAULT NULL, donor_city VARCHAR(120) DEFAULT NULL, donor_postal_code VARCHAR(30) DEFAULT NULL, is_anonymous TINYINT DEFAULT 0 NOT NULL, wants_tax_receipt TINYINT DEFAULT 0 NOT NULL, prayer_intention LONGTEXT DEFAULT NULL, status VARCHAR(30) DEFAULT \'registered\' NOT NULL, created_at DATETIME NOT NULL, member_id INT UNSIGNED DEFAULT NULL, INDEX idx_donations_email (donor_email), INDEX idx_donations_type (donation_type), UNIQUE INDEX uniq_donations_reference (reference), INDEX IDX_CDE989627597D3FE (member_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE members (id INT UNSIGNED AUTO_INCREMENT NOT NULL, full_name VARCHAR(180) NOT NULL, email VARCHAR(190) NOT NULL, password_hash VARCHAR(255) DEFAULT NULL, phone VARCHAR(50) DEFAULT NULL, role VARCHAR(80) DEFAULT \'Bénévole\' NOT NULL, motivation LONGTEXT DEFAULT NULL, status VARCHAR(30) DEFAULT \'active\' NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, INDEX idx_members_role (role), UNIQUE INDEX uniq_members_email (email), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE newsletter_subscribers (id INT UNSIGNED AUTO_INCREMENT NOT NULL, email VARCHAR(190) NOT NULL, is_active TINYINT DEFAULT 1 NOT NULL, created_at DATETIME NOT NULL, member_id INT UNSIGNED DEFAULT NULL, UNIQUE INDEX uniq_newsletter_email (email), INDEX IDX_192349637597D3FE (member_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE contact_messages ADD CONSTRAINT FK_412782017597D3FE FOREIGN KEY (member_id) REFERENCES members (id) ON DELETE SET NULL');
        $this->addSql('ALTER TABLE donations ADD CONSTRAINT FK_CDE989627597D3FE FOREIGN KEY (member_id) REFERENCES members (id) ON DELETE SET NULL');
        $this->addSql('ALTER TABLE newsletter_subscribers ADD CONSTRAINT FK_192349637597D3FE FOREIGN KEY (member_id) REFERENCES members (id) ON DELETE SET NULL');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE contact_messages DROP FOREIGN KEY FK_412782017597D3FE');
        $this->addSql('ALTER TABLE donations DROP FOREIGN KEY FK_CDE989627597D3FE');
        $this->addSql('ALTER TABLE newsletter_subscribers DROP FOREIGN KEY FK_192349637597D3FE');
        $this->addSql('DROP TABLE contact_messages');
        $this->addSql('DROP TABLE donations');
        $this->addSql('DROP TABLE members');
        $this->addSql('DROP TABLE newsletter_subscribers');
    }
}
