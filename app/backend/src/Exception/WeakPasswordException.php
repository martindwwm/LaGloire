<?php

declare(strict_types=1);

namespace App\Exception;

use App\Security\Password\PasswordViolation;
use Symfony\Component\HttpFoundation\Response;

/**
 * Levée lorsqu'un mot de passe ne respecte pas la {@see \App\Security\Password\PasswordPolicy}.
 */
final class WeakPasswordException extends ApiException
{
    /**
     * @param list<PasswordViolation> $violations
     */
    public function __construct(private readonly array $violations)
    {
        parent::__construct(
            'Mot de passe trop faible : '.implode(' ', array_map(
                static fn (PasswordViolation $v): string => $v->message(),
                $violations,
            )),
            Response::HTTP_UNPROCESSABLE_ENTITY,
            ['violations' => array_map(static fn (PasswordViolation $v): string => $v->value, $violations)],
        );
    }

    /**
     * @return list<PasswordViolation>
     */
    public function getViolations(): array
    {
        return $this->violations;
    }
}
