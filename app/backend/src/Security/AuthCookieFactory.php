<?php

namespace App\Security;

use App\Security\Jwt\TokenType;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Request;

/**
 * Fabrique et extrait le cookie d'authentification HttpOnly (`LAGLOIRE_TOKEN`).
 */
class AuthCookieFactory
{
    public const COOKIE_NAME = 'LAGLOIRE_TOKEN';

    public function createAuthCookie(string $token, Request $request): Cookie
    {
        return Cookie::create(
            self::COOKIE_NAME,
            $token,
            time() + TokenType::Access->ttlSeconds(),
            '/',
            null,
            $request->isSecure(),
            true,  // HttpOnly : inaccessible via document.cookie (protection XSS)
            false,
            Cookie::SAMESITE_LAX
        );
    }

    public function createLogoutCookie(Request $request): Cookie
    {
        return Cookie::create(
            self::COOKIE_NAME,
            null,
            1,
            '/',
            null,
            $request->isSecure(),
            true,
            false,
            Cookie::SAMESITE_LAX
        );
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
