<?php

declare(strict_types=1);

namespace App\Security;

use App\Security\Jwt\TokenType;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Encodage / décodage bas niveau des JWT signés HS256 (`firebase/php-jwt`).
 * La logique métier liée aux membres se trouve dans {@see MemberTokenService}.
 */
final class JwtManager
{
    private const ALGORITHM = 'HS256';
    private const ISSUER = 'lagloire-api';
    private const LEEWAY_SECONDS = 30;

    private readonly string $secret;

    public function __construct(
        #[Autowire('%env(default::JWT_SECRET)%')] ?string $jwtSecret = null,
        #[Autowire('%env(default::APP_SECRET)%')] ?string $appSecret = null,
    ) {
        $rawKey = trim((string) $jwtSecret) ?: trim((string) $appSecret);
        if ($rawKey === '') {
            throw new \LogicException('JWT_SECRET (ou APP_SECRET) doit être défini.');
        }
        // firebase/php-jwt exige une clé d'au moins 256 bits pour HS256.
        $this->secret = strlen($rawKey) >= 32 ? $rawKey : hash('sha256', $rawKey);
    }

    /**
     * @param array<string, scalar> $claims Revendications additionnelles
     */
    public function encode(TokenType $type, int $subject, array $claims = []): string
    {
        $now = time();

        return JWT::encode([
            ...$claims,
            'iss' => self::ISSUER,
            'typ' => $type->value,
            'sub' => $subject,
            'iat' => $now,
            'exp' => $now + $type->ttlSeconds(),
        ], $this->secret, self::ALGORITHM);
    }

    /**
     * Retourne les revendications si la signature, l'expiration, l'émetteur
     * et le type correspondent ; `null` sinon.
     *
     * @return array<string, mixed>|null
     */
    public function decode(string $token, TokenType $expectedType): ?array
    {
        $token = trim($token);
        if ($token === '') {
            return null;
        }

        JWT::$leeway = self::LEEWAY_SECONDS;

        try {
            $claims = (array) JWT::decode($token, new Key($this->secret, self::ALGORITHM));
        } catch (\Throwable) {
            return null;
        }

        $isValid = ($claims['iss'] ?? null) === self::ISSUER
            && ($claims['typ'] ?? null) === $expectedType->value
            && is_int($claims['sub'] ?? null);

        return $isValid ? $claims : null;
    }

    /**
     * Empreinte HMAC courte d'une valeur sensible (ex. hachage du mot de passe),
     * permettant d'invalider des jetons sans exposer la valeur source.
     */
    public function fingerprint(string $value): string
    {
        return substr(hash_hmac('sha256', $value, $this->secret), 0, 24);
    }
}
