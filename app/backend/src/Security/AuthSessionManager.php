<?php

declare(strict_types=1);

namespace App\Security;

use App\Entity\Member;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Ouvre et ferme la session membre en posant / supprimant le cookie JWT HttpOnly.
 */
final class AuthSessionManager
{
    public function __construct(
        private readonly MemberTokenService $tokens,
        private readonly AuthCookieFactory $cookies,
    ) {
    }

    public function open(Response $response, Member $member, Request $request): Response
    {
        $response->headers->setCookie(
            $this->cookies->createAuthCookie($this->tokens->createAccessToken($member), $request)
        );

        return $response;
    }

    public function close(Response $response, Request $request): Response
    {
        $response->headers->setCookie($this->cookies->createLogoutCookie($request));

        return $response;
    }
}
