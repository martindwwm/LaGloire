<?php

declare(strict_types=1);

namespace App\Service\Mail;

use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Génère et vérifie des liens de désinscription newsletter signés par HMAC-SHA256.
 */
final class NewsletterUnsubscribeSigner
{
    public function __construct(
        #[Autowire(env: 'APP_SECRET')]
        private readonly string $secret,
        #[Autowire(env: 'FRONTEND_URL')]
        private readonly string $frontendUrl = 'http://localhost',
    ) {
    }

    public function buildUrl(string $email): string
    {
        $normalized = strtolower(trim($email));
        $token = $this->sign($normalized);
        $base = rtrim($this->frontendUrl ?: 'http://localhost', '/');

        return sprintf(
            '%s/api/newsletter/unsubscribe?email=%s&token=%s',
            $base,
            rawurlencode($normalized),
            rawurlencode($token)
        );
    }

    public function isValid(string $email, string $token): bool
    {
        $normalized = strtolower(trim($email));
        if ($normalized === '' || $token === '') {
            return false;
        }

        return hash_equals($this->sign($normalized), $token);
    }

    private function sign(string $normalizedEmail): string
    {
        return hash_hmac('sha256', 'newsletter-unsub:' . $normalizedEmail, $this->secret);
    }
}
