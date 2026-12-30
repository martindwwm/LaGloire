<?php

namespace App\Security;

use App\Security\Jwt\TokenType;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Request;

/**
 * Fabrique et extrait le cookie d'authentification HttpOnly (`LAGLOIRE_TOKEN`).
 * Bascule automatiquement sur `SameSite=None; Secure` lorsque le frontend et l'API
 * sont hébergés sur des domaines distincts en HTTPS (ex. Vercel + Railway).
 */
class AuthCookieFactory
{
    public const COOKIE_NAME = 'LAGLOIRE_TOKEN';

    public function __construct(
        #[Autowire(env: 'FRONTEND_URL')]
        private readonly string $frontendUrl = 'http://localhost',
        #[Autowire(env: 'default::COOKIE_SAMESITE')]
        private readonly ?string $configuredSameSite = null,
    ) {
    }

    public function createAuthCookie(string $token, Request $request): Cookie
    {
        [$secure, $sameSite] = $this->resolveCookieAttributes($request);

        return Cookie::create(
            self::COOKIE_NAME,
            $token,
            time() + TokenType::Access->ttlSeconds(),
            '/',
            null,
            $secure,
            true,  // HttpOnly : inaccessible via document.cookie (protection XSS)
            false,
            $sameSite
        );
    }

    public function createLogoutCookie(Request $request): Cookie
    {
        [$secure, $sameSite] = $this->resolveCookieAttributes($request);

        return Cookie::create(
            self::COOKIE_NAME,
            null,
            1,
            '/',
            null,
            $secure,
            true,
            false,
            $sameSite
        );
    }

    /**
     * @return array{0: bool, 1: string}
     */
    private function resolveCookieAttributes(Request $request): array
    {
        $isHttps = $request->isSecure()
            || strtolower((string) $request->headers->get('X-Forwarded-Proto', '')) === 'https'
            || str_starts_with(strtolower($this->frontendUrl), 'https://');

        $mode = strtolower(trim((string) $this->configuredSameSite));
        if ($mode === 'none' && $isHttps) {
            return [true, Cookie::SAMESITE_NONE];
        }
        if ($mode === 'lax' || $mode === 'strict') {
            return [$isHttps, $mode];
        }

        $frontendHost = strtolower((string) parse_url($this->frontendUrl, PHP_URL_HOST));
        $apiHost = strtolower($request->getHost());
        $isCrossSiteHttps = $isHttps && $frontendHost !== '' && $apiHost !== '' && $frontendHost !== $apiHost;

        return $isCrossSiteHttps
            ? [true, Cookie::SAMESITE_NONE]
            : [$isHttps, Cookie::SAMESITE_LAX];
    }

    public function extractToken(Request $request): ?string
    {
        $cookieToken = $request->cookies->get(self::COOKIE_NAME);
        if (is_string($cookieToken) && trim($cookieToken) !== '') {
            return trim($cookieToken);
        }

        $header = (string) $request->headers->get('Authorization', '');

        return preg_match('/^Bearer\s+(\S+)$/i', trim($header), $m) ? $m[1] : null;
    }
}
