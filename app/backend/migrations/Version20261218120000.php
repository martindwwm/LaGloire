<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Paiement en ligne des dons via Stripe Checkout : montant débité (après conversion),
 * taux appliqué et identifiants Stripe nécessaires au rapprochement des webhooks.
 */
final class Version20261218120000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add Stripe checkout and currency conversion columns to donations';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE donations
            ADD charged_amount NUMERIC(12, 2) DEFAULT NULL,
            ADD charged_currency VARCHAR(3) DEFAULT NULL,
            ADD exchange_rate NUMERIC(18, 8) DEFAULT NULL,
            ADD stripe_checkout_session_id VARCHAR(255) DEFAULT NULL,
            ADD stripe_payment_intent_id VARCHAR(255) DEFAULT NULL,
            ADD stripe_subscription_id VARCHAR(255) DEFAULT NULL,
            ADD paid_at DATETIME DEFAULT NULL');
        $this->addSql('CREATE UNIQUE INDEX uniq_donations_stripe_session ON donations (stripe_checkout_session_id)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP INDEX uniq_donations_stripe_session ON donations');
        $this->addSql('ALTER TABLE donations
            DROP charged_amount,
            DROP charged_currency,
            DROP exchange_rate,
            DROP stripe_checkout_session_id,
            DROP stripe_payment_intent_id,
            DROP stripe_subscription_id,
            DROP paid_at');
    }
}
