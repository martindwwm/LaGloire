<?php

declare(strict_types=1);

namespace App\Service\Mail;

use App\Entity\Member;
use App\Security\MemberTokenService;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Envoie un lien signé de confirmation d'adresse e-mail après inscription.
 */
final class EmailVerificationMailer
{
    public function __construct(
        private readonly SmtpClient $smtp,
        private readonly MemberTokenService $tokens,
        #[Autowire(env: 'FRONTEND_URL')]
        private readonly string $frontendUrl = 'http://localhost',
    ) {
    }

    public function sendVerification(Member $member): void
    {
        $token = $this->tokens->createEmailVerificationToken($member);
        $base = rtrim($this->frontendUrl ?: 'http://localhost', '/');
        $verifyUrl = sprintf('%s/verifier-email?token=%s', $base, rawurlencode($token));

        $safeName = htmlspecialchars($member->getFullName(), ENT_QUOTES, 'UTF-8');
        $safeUrl = htmlspecialchars($verifyUrl, ENT_QUOTES, 'UTF-8');
        $year = date('Y');
        $subject = 'Confirmez votre adresse e-mail — LaGloire de Dieu';

        $textBody = <<<TEXT
LaGloire de Dieu — Confirmation de votre compte membre
------------------------------------------------------------

Bonjour {$member->getFullName()},

Bienvenue dans la communauté LaGloire de Dieu !
Pour confirmer votre adresse e-mail, cliquez sur le lien suivant (valable 24 heures) :

{$verifyUrl}

Fraternellement,
Association LaGloire de Dieu · © {$year}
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
            <td align="center" style="padding:28px 36px 20px;background-color:#0d1938;border-bottom:3px solid #eab308;">
              <div style="font-size:11.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fde047;margin-bottom:8px;">
                LaGloire de Dieu · ESPACE MEMBRE
              </div>
              <h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">
                Confirmez votre adresse e-mail
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 36px 32px;">
              <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#334155;">
                Bonjour <strong>{$safeName}</strong>,
              </p>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.65;color:#334155;">
                Merci de rejoindre l’Association LaGloire de Dieu. Cliquez sur le bouton ci-dessous pour confirmer votre adresse e-mail (lien valable 24 heures) :
              </p>
              <p style="margin:0 0 24px;text-align:center;">
                <a href="{$safeUrl}" style="display:inline-block;padding:12px 26px;border-radius:999px;background-color:#eab308;color:#070e24;font-weight:700;font-size:14px;text-decoration:none;">
                  Confirmer mon adresse e-mail
                </a>
              </p>
              <p style="margin:0;font-size:12.5px;color:#64748b;">
                Association LaGloire de Dieu · © {$year}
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

        $this->smtp->send($member->getEmail(), $member->getFullName(), $subject, $textBody, $htmlBody);
    }
}
