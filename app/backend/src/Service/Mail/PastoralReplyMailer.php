<?php

declare(strict_types=1);

namespace App\Service\Mail;

use App\Entity\ContactMessage;

/**
 * Expédie la réponse pastorale ou administrative d'un administrateur
 * suite à une requête de prière ou un message de contact (via Mailpit / SMTP).
 */
final class PastoralReplyMailer
{
    public function __construct(private readonly SmtpClient $smtp)
    {
    }

    public function sendReply(
        ContactMessage $message,
        string $replyText,
        string $adminName,
    ): void {
        $data = $message->toHistoryArray();
        $recipientName = htmlspecialchars((string) $data['name'], ENT_QUOTES, 'UTF-8');
        $recipientEmail = (string) $data['email'];
        $originalText = nl2br(htmlspecialchars((string) $data['message'], ENT_QUOTES, 'UTF-8'));
        $formattedReply = nl2br(htmlspecialchars(trim($replyText), ENT_QUOTES, 'UTF-8'));
        $safeAdmin = htmlspecialchars($adminName, ENT_QUOTES, 'UTF-8');
        $year = date('Y');
        $subject = 'Réponse à votre message — LaGloire de dieu';

        $textBody = <<<TEXT
LaGloire de dieu — Cellule d'Intercession & Secrétariat
------------------------------------------------------------

Bonjour {$data['name']},

{$replyText}

------------------------------------------------------------
Rappel de votre message :
« {$data['message']} »

Fraternellement,
{$adminName} — Équipe LaGloire de dieu
seraessobenie@gmail.com
© {$year} Association LaGloire de dieu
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
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background-color:#ffffff;border:1px solid #dadce0;border-radius:12px;overflow:hidden;">
          <tr>
            <td align="center" style="padding:28px 36px 18px;border-bottom:1px solid #f1f5f9;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0d1938;margin-bottom:8px;">
                LaGloire de dieu · INTERCESSION &amp; ACCOMPAGNEMENT
              </div>
              <h1 style="margin:0;font-size:20px;font-weight:600;color:#0f172a;">
                Réponse à votre requête
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 36px 30px;">
              <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#334155;">
                Bonjour <strong>{$recipientName}</strong>,
              </p>
              <div style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#0f172a;">
                {$formattedReply}
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border-left:3px solid #eab308;border-radius:6px;padding:14px 16px;margin-bottom:20px;">
                <tr>
                  <td>
                    <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:#64748b;margin-bottom:4px;">
                      Votre message initial
                    </div>
                    <div style="font-size:13px;line-height:1.55;color:#475569;font-style:italic;">
                      « {$originalText} »
                    </div>
                  </td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#475569;">
                Fraternellement,<br />
                <strong>{$safeAdmin}</strong> · Association LaGloire de dieu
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

        $this->smtp->send($recipientEmail, (string) $data['name'], $subject, $textBody, $htmlBody);
    }
}
