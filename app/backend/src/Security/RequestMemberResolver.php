<?php

declare(strict_types=1);

namespace App\Security;

use App\Entity\Member;
use App\Security\Jwt\TokenType;
use Symfony\Component\HttpFoundation\Request;

/**
 * Résout l'entité `Member` authentifiée à partir du jeton d'accès de la requête.
 */
final class RequestMemberResolver
{
    public function __construct(
        private readonly AuthCookieFactory $cookies,
        private readonly MemberTokenService $tokens,
        private readonly TokenRevocationStore $revocationStore,
    ) {
    }

    public function resolve(Request $request): ?Member
    {
        $token = $this->cookies->extractToken($request);
        if ($token === null || $this->revocationStore->isRevoked($token)) {
            return null;
        }

        $member = $this->tokens->resolveMember($token, TokenType::Access);

        return $member !== null && !$member->isSuspended() ? $member : null;
    }
}
