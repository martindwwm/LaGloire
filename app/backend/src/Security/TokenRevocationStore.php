<?php

declare(strict_types=1);

namespace App\Security;

use App\Security\Jwt\TokenType;
use Psr\Cache\CacheItemPoolInterface;

/**
 * Liste de révocation des JWT (stockée dans le cache applicatif / Redis)
 * afin d'invalider immédiatement un jeton lors de la déconnexion.
 */
final class TokenRevocationStore
{
    public function __construct(private readonly CacheItemPoolInterface $cache)
    {
    }

    public function revoke(string $token): void
    {
        $trimmed = trim($token);
        if ($trimmed === '') {
            return;
        }

        $item = $this->cache->getItem($this->cacheKey($trimmed));
        $item->set(true);
        $item->expiresAfter(TokenType::Access->ttlSeconds());
        $this->cache->save($item);
    }

    public function isRevoked(string $token): bool
    {
        $trimmed = trim($token);
        if ($trimmed === '') {
            return false;
        }

        return $this->cache->getItem($this->cacheKey($trimmed))->isHit();
    }

    private function cacheKey(string $token): string
    {
        return 'jwt_revoked_' . hash('sha256', $token);
    }
}
