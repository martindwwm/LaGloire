<?php

declare(strict_types=1);

namespace App\Service\Mail;

use App\Entity\Donation;

/**
 * Expédie un e-mail de confirmation et récapitulatif de don après validation
 * d'un paiement en ligne Stripe.
 */
final class DonationConfirmationMailer
{
    public function __construct(private readonly SmtpClient $smtp)
    {
    }

    public function sendReceipt(Donation $donation): void
    {
        $recipientEmail = $donation->getDonorEmail();
        if ($recipientEmail === '') {
            return;
        }

        $donorName = $donation->getDonorName() ?: 'Cher donateur';
        $safeName = htmlspecialchars($donorName, ENT_QUOTES, 'UTF-8');
        $reference = htmlspecialchars($donation->getReference(), ENT_QUOTES, 'UTF-8');
        $amount = htmlspecialchars($donation->getAmount() . ' ' . $donation->getCurrency(), ENT_QUOTES, 'UTF-8');
        $date = date('d/m/Y');
        $year = date('Y');
        $subject = sprintf('Confirmation de votre don (%s) — LaGloire de Dieu', $donation->getReference());

        $textBody = <<<TEXT
LaGloire de Dieu — Confirmation de don
------------------------------------------------------------

Bonjour {$donorName},

Nous vous remercions chaleureusement pour votre générosité. Votre offrande a bien été confirmée.

Référence : {$donation->getReference()}
Montant : {$donation->getAmount()} {$donation->getCurrency()}
Date : {$date}
Statut : Payé (Stripe)

Vous pouvez retrouver et imprimer votre reçu à tout moment depuis votre Espace Membre.

Que Dieu vous bénisse abondamment,
Association LaGloire de Dieu
seraessobenie@gmail.com
© {$year} Association LaGloire de Dieu
TEXT;

        $htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{$subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Google Sans',Roboto,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background-color:#ffffff;border:1px solid #dadce0;border-radius:12px;overflow:hidden;">
          <tr>
            <td align="center" style="padding:28px 36px 20px;background-color:#0d1938;border-bottom:3px solid #eab308;">
              <div style="font-size:11.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fde047;margin-bottom:8px;">
                LaGloire de Dieu · REÇU D’OFFRANDE
              </div>
              <h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">
                Merci pour votre générosité
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 36px 32px;">
              <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#334155;">
                Bonjour <strong>{$safeName}</strong>,
              </p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#334155;">
                Votre paiement par carte a bien été confirmé. Voici le récapitulatif de votre contribution :
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid #eab308;border-radius:8px;padding:16px;margin-bottom:22px;">
                <tr>
                  <td style="font-size:13.5px;line-height:1.8;color:#0f172a;">
                    <strong>Référence :</strong> {$reference}<br />
                    <strong>Montant :</strong> {$amount}<br />
                    <strong>Date :</strong> {$date}<br />
                    <strong>Statut :</strong> Payé (Stripe) ✓
                  </td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#475569;">
                Que Dieu vous bénisse abondamment,<br />
                <strong>Association LaGloire de Dieu</strong> · © {$year}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

        $this->smtp->send($recipientEmail, $donorName, $subject, $textBody, $htmlBody);
    }
}
