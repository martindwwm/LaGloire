<?php

declare(strict_types=1);

namespace App\Security;

use App\Entity\Member;
use App\Exception\AccessDeniedApiException;
use Symfony\Component\HttpFoundation\Request;

/**
 * Vérifie que la requête provient d'un membre authentifié disposant des droits administrateur.
 */
final class AdminAccessGuard
{
    public function __construct(private readonly RequestMemberResolver $memberResolver)
    {
    }

    public function requireAdmin(Request $request): Member
    {
        $member = $this->memberResolver->resolve($request);
        if ($member === null || !$member->isAdmin()) {
            throw new AccessDeniedApiException();
        }

        return $member;
    }
}
