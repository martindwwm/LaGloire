<?php

declare(strict_types=1);

namespace App\Service\Donation;

use App\Entity\Donation;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Fournit les coordonnées bancaires de l'association (lues depuis l'environnement)
 * pour accompagner un don par virement bancaire.
 */
final class BankTransferInstructionsProvider
{
    private readonly string $accountHolder;
    private readonly string $iban;
    private readonly string $bic;
    private readonly string $bankName;

    public function __construct(
        #[Autowire('%env(default::BANK_ACCOUNT_HOLDER)%')] ?string $accountHolder = null,
        #[Autowire('%env(default::BANK_IBAN)%')] ?string $iban = null,
        #[Autowire('%env(default::BANK_BIC)%')] ?string $bic = null,
        #[Autowire('%env(default::BANK_NAME)%')] ?string $bankName = null,
    ) {
        $this->accountHolder = trim((string) $accountHolder) ?: 'Association LaGloire de Dieu';
        $this->iban = self::formatIban((string) $iban);
        $this->bic = strtoupper(trim((string) $bic));
        $this->bankName = trim((string) $bankName);
    }

    public function isConfigured(): bool
    {
        return $this->iban !== '';
    }

    /**
     * @return array<string, mixed>|null `null` si aucun IBAN n'est configuré
     */
    public function forDonation(Donation $donation): ?array
    {
        if (!$this->isConfigured()) {
            return null;
        }

        return [
            'accountHolder' => $this->accountHolder,
            'iban' => $this->iban,
            'bic' => $this->bic,
            'bankName' => $this->bankName,
            'reference' => $donation->getReference(),
            'amount' => (float) $donation->getAmount(),
            'currency' => $donation->getCurrency(),
        ];
    }

    private static function formatIban(string $raw): string
    {
        $compact = strtoupper(preg_replace('/\s+/', '', trim($raw)) ?? '');

        return $compact === '' ? '' : trim(chunk_split($compact, 4, ' '));
    }
}
