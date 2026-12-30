<?php

declare(strict_types=1);

namespace App\Service\Mail;

use App\Entity\Donation;

/**
 * Envoie au donateur les instructions de virement bancaire (IBAN, BIC et référence obligatoire)
 * via Mailpit en local ou le serveur SMTP configuré en production.
 */
final class BankTransferInstructionsMailer
{
    public function __construct(private readonly SmtpClient $smtp)
    {
    }

    /**
     * @param array{accountHolder: string, iban: string, bic: string, bankName: string, reference: string, amount: float, currency: string} $instructions
     */
    public function sendInstructions(Donation $donation, array $instructions): void
    {
        $recipientEmail = $donation->getDonorEmail();
        $recipientName = $donation->getDonorName();
        $safeName = htmlspecialchars($recipientName, ENT_QUOTES, 'UTF-8');
        $safeHolder = htmlspecialchars($instructions['accountHolder'], ENT_QUOTES, 'UTF-8');
        $safeIban = htmlspecialchars($instructions['iban'], ENT_QUOTES, 'UTF-8');
        $safeBic = htmlspecialchars($instructions['bic'], ENT_QUOTES, 'UTF-8');
        $safeBank = htmlspecialchars($instructions['bankName'], ENT_QUOTES, 'UTF-8');
        $safeRef = htmlspecialchars($instructions['reference'], ENT_QUOTES, 'UTF-8');
        $formattedAmount = number_format($instructions['amount'], 2, ',', ' ') . ' ' . $instructions['currency'];
        $safeAmount = htmlspecialchars($formattedAmount, ENT_QUOTES, 'UTF-8');
        $year = date('Y');
        $subject = sprintf('Instructions de virement — Don %s — LaGloire de Dieu', $instructions['reference']);

        $textBody = <<<TEXT
LaGloire de Dieu — Instructions de virement bancaire
------------------------------------------------------------

Bonjour {$recipientName},

Merci pour votre engagement généreux envers l'association LaGloire de Dieu.
Pour finaliser votre don de {$formattedAmount}, veuillez effectuer un virement bancaire aux coordonnées suivantes :

Titulaire : {$instructions['accountHolder']}
Banque    : {$instructions['bankName']}
IBAN      : {$instructions['iban']}
BIC       : {$instructions['bic']}
Motif / Référence obligatoire : {$instructions['reference']}

Dès réception du virement sur notre compte, votre don sera validé par notre trésorerie et votre reçu sera disponible.

Fraternellement,
L'équipe LaGloire de Dieu
© {$year} Association LaGloire de Dieu
TEXT;

        $bicRow = $safeBic !== ''
            ? "<tr><td style=\"padding:6px 0;color:#64748b;font-size:13px;\">BIC / SWIFT</td><td style=\"padding:6px 0;text-align:right;font-family:monospace;font-weight:700;color:#0f172a;font-size:13px;\">{$safeBic}</td></tr>"
            : '';
        $bankRow = $safeBank !== ''
            ? "<tr><td style=\"padding:6px 0;color:#64748b;font-size:13px;\">Banque</td><td style=\"padding:6px 0;text-align:right;font-weight:600;color:#0f172a;font-size:13px;\">{$safeBank}</td></tr>"
            : '';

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
            <td align="center" style="padding:28px 36px 18px;border-bottom:1px solid #f1f5f9;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0d1938;margin-bottom:8px;">
                LaGloire de Dieu · DONS &amp; OFFRANDES
              </div>
              <h1 style="margin:0;font-size:20px;font-weight:600;color:#0f172a;">
                Instructions de virement bancaire
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 36px 30px;">
              <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#334155;">
                Bonjour <strong>{$safeName}</strong>,
              </p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#334155;">
                Merci pour votre générosité. Pour finaliser votre don de <strong>{$safeAmount}</strong>, effectuez un virement bancaire avec les coordonnées ci-dessous en indiquant impérativement la référence dans le motif :
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px 18px;margin-bottom:20px;">
                <tr>
                  <td style="padding:6px 0;color:#64748b;font-size:13px;">Titulaire</td>
                  <td style="padding:6px 0;text-align:right;font-weight:700;color:#0f172a;font-size:13px;">{$safeHolder}</td>
                </tr>
                {$bankRow}
                <tr>
                  <td style="padding:6px 0;color:#64748b;font-size:13px;">IBAN</td>
                  <td style="padding:6px 0;text-align:right;font-family:monospace;font-weight:700;color:#0f172a;font-size:13px;">{$safeIban}</td>
                </tr>
                {$bicRow}
                <tr>
                  <td style="padding:8px 0 4px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px;">Référence (motif)</td>
                  <td style="padding:8px 0 4px;border-top:1px solid #e2e8f0;text-align:right;font-family:monospace;font-weight:800;color:#b45309;font-size:14px;">{$safeRef}</td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#475569;">
                Dès réception du virement, votre don sera validé par notre équipe et votre reçu fiscal sera édité.<br /><br />
                Fraternellement,<br />
                <strong>Association LaGloire de Dieu</strong>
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

        $this->smtp->send($recipientEmail, $recipientName, $subject, $textBody, $htmlBody);
    }
}
