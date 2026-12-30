<?php

declare(strict_types=1);

namespace App\Service\Mail;

/**
 * Expédie un message de la Lettre Spirituelle / Newsletter à un abonné actif
 * via le client SMTP configuré (Mailpit en dev, SMTP en production).
 */
final class NewsletterBroadcastMailer
{
    public function __construct(
        private readonly SmtpClient $smtp,
        private readonly NewsletterUnsubscribeSigner $unsubscribeSigner,
    ) {
    }

    public function send(
        string $recipientEmail,
        string $recipientName,
        string $subject,
        string $messageBody,
        string $adminName,
    ): void {
        $cleanSubject = trim($subject);
        $cleanBody = trim($messageBody);
        $safeSubject = htmlspecialchars($cleanSubject, ENT_QUOTES, 'UTF-8');
        $safeName = htmlspecialchars($recipientName ?: 'Cher(e) abonné(e)', ENT_QUOTES, 'UTF-8');
        $formattedBody = nl2br(htmlspecialchars($cleanBody, ENT_QUOTES, 'UTF-8'));
        $safeAdmin = htmlspecialchars($adminName, ENT_QUOTES, 'UTF-8');
        $year = date('Y');
        $unsubscribeUrl = $this->unsubscribeSigner->buildUrl($recipientEmail);
        $safeUnsubUrl = htmlspecialchars($unsubscribeUrl, ENT_QUOTES, 'UTF-8');

        $textBody = <<<TEXT
LaGloire de dieu — Lettre Spirituelle & Annonces
------------------------------------------------------------

{$cleanSubject}

Bonjour {$recipientName},

{$cleanBody}

------------------------------------------------------------
Fraternellement,
{$adminName} — Association LaGloire de dieu
seraessobenie@gmail.com
© {$year} Association LaGloire de dieu

Pour ne plus recevoir cette lettre : {$unsubscribeUrl}
TEXT;

        $htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{$safeSubject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Google Sans',Roboto,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #dadce0;border-radius:12px;overflow:hidden;">
          <tr>
            <td align="center" style="padding:28px 36px 20px;background-color:#0d1938;border-bottom:3px solid #eab308;">
              <div style="font-size:11.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fde047;margin-bottom:8px;">
                LaGloire de dieu · LETTRE SPIRITUELLE
              </div>
              <h1 style="margin:0;font-size:21px;font-weight:700;color:#ffffff;line-height:1.3;">
                {$safeSubject}
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 36px 32px;">
              <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#334155;">
                Bonjour <strong>{$safeName}</strong>,
              </p>
              <div style="margin:0 0 24px;font-size:14.5px;line-height:1.75;color:#0f172a;">
                {$formattedBody}
              </div>
              <hr style="border:none;border-top:1px solid #e2e8f0;margin:22px 0;" />
              <p style="margin:0;font-size:13px;line-height:1.6;color:#475569;">
                Fraternellement,<br />
                <strong>{$safeAdmin}</strong> · Association LaGloire de dieu
              </p>
              <p style="margin:12px 0 0;font-size:11.5px;color:#94a3b8;">
                Vous recevez cet e-mail car vous êtes abonné(e) à la newsletter de l’Association LaGloire de dieu. © {$year} ·
                <a href="{$safeUnsubUrl}" style="color:#64748b;text-decoration:underline;">Se désinscrire en un clic</a>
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

        $this->smtp->send($recipientEmail, $recipientName, $cleanSubject, $textBody, $htmlBody);
    }
}
