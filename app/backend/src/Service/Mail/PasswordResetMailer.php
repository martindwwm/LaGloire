<?php

declare(strict_types=1);

namespace App\Service\Mail;

use App\Entity\Member;

/**
 * Construit et expédie l'e-mail transactionnel de sécurité pour la
 * réinitialisation du mot de passe d'un compte membre.
 */
final class PasswordResetMailer
{
    public function __construct(private readonly SmtpClient $smtp)
    {
    }

    public function sendResetEmail(Member $member, string $resetUrl, int $ttlMinutes = 30): void
    {
        $fullName = htmlspecialchars($member->getFullName(), ENT_QUOTES, 'UTF-8');
        $email = htmlspecialchars($member->getEmail(), ENT_QUOTES, 'UTF-8');
        $safeUrl = htmlspecialchars($resetUrl, ENT_QUOTES, 'UTF-8');
        $year = date('Y');
        $subject = 'Alerte de sécurité : réinitialisation de votre mot de passe LaGloire de dieu';

        $textBody = <<<TEXT
LaGloire de dieu — Sécurité du compte membre
------------------------------------------------------------

Demande de réinitialisation de mot de passe
Compte : {$member->getEmail()}

Bonjour {$member->getFullName()},

Nous avons reçu une demande visant à réinitialiser le mot de passe associé à votre compte membre LaGloire de dieu.

Pour définir un nouveau mot de passe, veuillez ouvrir le lien sécurisé ci-dessous :
{$resetUrl}

Pour votre sécurité, ce lien est à usage unique et expirera dans {$ttlMinutes} minutes.

Vous n'êtes pas à l'origine de cette demande ?
Si vous n'avez pas demandé la réinitialisation de votre mot de passe, vous pouvez ignorer cet e-mail. Votre compte reste protégé et aucune modification n'a été apportée.

------------------------------------------------------------
Cet e-mail vous a été envoyé automatiquement pour la sécurité de votre compte membre LaGloire de dieu.
Contact : seraessobenie@gmail.com
© {$year} Association LaGloire de dieu. Tous droits réservés.
TEXT;

        $htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{$subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Google Sans',Roboto,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1e293b;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background-color:#ffffff;border:1px solid #dadce0;border-radius:12px;overflow:hidden;">
          <!-- En-tête sobre style Google Account -->
          <tr>
            <td align="center" style="padding:32px 36px 20px;border-bottom:1px solid #f1f5f9;">
              <div style="font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0d1938;margin-bottom:10px;">
                LaGloire de dieu · COMPTE MEMBRE
              </div>
              <h1 style="margin:0 0 14px;font-size:22px;font-weight:600;line-height:1.35;color:#0f172a;">
                Réinitialisation de votre mot de passe
              </h1>
              <!-- Pastille identifiant du compte -->
              <div style="display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid #dadce0;background-color:#f8fafc;font-size:13px;color:#334155;font-weight:500;">
                {$email}
              </div>
            </td>
          </tr>

          <!-- Corps du message -->
          <tr>
            <td style="padding:28px 36px 32px;">
              <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#334155;">
                Bonjour <strong>{$fullName}</strong>,
              </p>
              <p style="margin:0 0 24px;font-size:14px;line-height:1.65;color:#334155;">
                Nous avons reçu une demande de réinitialisation du mot de passe de votre compte membre <strong>LaGloire de dieu</strong>. Pour choisir un nouveau mot de passe, cliquez sur le bouton ci-dessous :
              </p>

              <!-- Bouton d'action principal -->
              <div style="text-align:center;margin:28px 0;">
                <a href="{$safeUrl}" style="display:inline-block;padding:12px 28px;border-radius:6px;background-color:#0d1938;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;letter-spacing:0.01em;">
                  Réinitialiser le mot de passe
                </a>
              </div>

              <p style="margin:0 0 22px;font-size:13px;line-height:1.6;color:#64748b;text-align:center;">
                Pour votre sécurité, ce lien est à usage unique et expirera dans <strong>{$ttlMinutes} minutes</strong>.
              </p>

              <!-- Encadré de sécurité -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:24px;">
                <tr>
                  <td>
                    <div style="font-size:13px;font-weight:600;color:#0f172a;margin-bottom:4px;">
                      Vous n'êtes pas à l'origine de cette demande ?
                    </div>
                    <div style="font-size:12.5px;line-height:1.55;color:#475569;">
                      Si vous n'avez pas demandé à modifier votre mot de passe, vous pouvez ignorer et supprimer cet e-mail. Votre mot de passe actuel ne sera pas modifié.
                    </div>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 6px;font-size:12px;line-height:1.5;color:#64748b;">
                Si le bouton ne fonctionne pas, copiez et collez l'adresse suivante dans votre navigateur :
              </p>
              <p style="margin:0;font-size:11.5px;line-height:1.5;color:#2563eb;word-break:break-all;">
                <a href="{$safeUrl}" style="color:#2563eb;text-decoration:underline;">{$safeUrl}</a>
              </p>
            </td>
          </tr>
        </table>

        <!-- Pied de page institutionnel -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;padding:18px 16px 0;">
          <tr>
            <td align="center" style="font-size:11.5px;line-height:1.6;color:#64748b;">
              Cet e-mail vous a été envoyé pour vous informer de modifications importantes apportées à votre compte membre LaGloire de dieu.<br />
              © {$year} Association LaGloire de dieu · <a href="mailto:seraessobenie@gmail.com" style="color:#475569;text-decoration:underline;">seraessobenie@gmail.com</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

        $this->smtp->send($member->getEmail(), $member->getFullName(), $subject, $textBody, $htmlBody);
    }
}
