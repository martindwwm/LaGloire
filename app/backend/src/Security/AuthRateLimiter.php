<?php

declare(strict_types=1);

namespace App\Security;

use App\Exception\TooManyRequestsException;
use Psr\Cache\CacheItemPoolInterface;

/**
 * Limitation de débit (anti-bruteforce & anti-spam) sur la connexion
 * et la demande de réinitialisation de mot de passe.
 */
final class AuthRateLimiter
{
    private const WINDOW_SECONDS = 600; // 10 minutes
    private const MAX_LOGIN_ATTEMPTS = 5;
    private const MAX_FORGOT_ATTEMPTS = 3;

    public function __construct(private readonly CacheItemPoolInterface $cache)
    {
    }

    public function assertLoginAllowed(string $ip, string $email): void
    {
        if ($this->getCount($this->loginKey($ip, $email)) >= self::MAX_LOGIN_ATTEMPTS) {
            throw new TooManyRequestsException(self::WINDOW_SECONDS);
        }
    }

    public function recordLoginFailure(string $ip, string $email): void
    {
        $this->increment($this->loginKey($ip, $email));
    }

    public function clearLoginFailures(string $ip, string $email): void
    {
        $this->cache->deleteItem($this->loginKey($ip, $email));
    }

    public function consumeForgotPasswordQuota(string $ip, string $email): void
    {
        $key = 'auth_forgot_'.hash('sha256', strtolower(trim($ip)).'|'.strtolower(trim($email)));
        if ($this->getCount($key) >= self::MAX_FORGOT_ATTEMPTS) {
            throw new TooManyRequestsException(self::WINDOW_SECONDS);
        }
        $this->increment($key);
    }

    /**
     * Limite les soumissions répétées sur les endpoints publics (contact, newsletter, don, adhésion).
     */
    public function consumePublicActionQuota(
        string $ip,
        string $scope,
        int $maxAttempts = 10,
        int $windowSeconds = self::WINDOW_SECONDS,
    ): void {
        $key = 'pub_' . preg_replace('/[^a-z0-9_]/i', '', $scope) . '_' . hash('sha256', strtolower(trim($ip)));
        if ($this->getCount($key) >= $maxAttempts) {
            throw new TooManyRequestsException($windowSeconds);
        }
        $this->increment($key, $windowSeconds);
    }

    private function loginKey(string $ip, string $email): string
    {
        return 'auth_login_'.hash('sha256', strtolower(trim($ip)).'|'.strtolower(trim($email)));
    }

    private function getCount(string $key): int
    {
        $item = $this->cache->getItem($key);

        return $item->isHit() ? (int) $item->get() : 0;
    }

    private function increment(string $key, int $windowSeconds = self::WINDOW_SECONDS): void
    {
        $item = $this->cache->getItem($key);
        $count = ($item->isHit() ? (int) $item->get() : 0) + 1;
        $item->set($count);
        $item->expiresAfter($windowSeconds);
        $this->cache->save($item);
    }
}
