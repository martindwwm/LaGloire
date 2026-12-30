<?php

declare(strict_types=1);

require dirname(__DIR__) . '/vendor/autoload.php';

use App\Entity\Member;
use App\Security\Jwt\TokenType;
use App\Security\JwtManager;
use App\Security\Password\PasswordPolicy;
use App\Service\Mail\NewsletterUnsubscribeSigner;

$passed = 0;
$failed = 0;

function check(string $label, bool $condition): void
{
    global $passed, $failed;
    if ($condition) {
        $passed++;
        echo "  [OK] {$label}\n";
    } else {
        $failed++;
        echo "  [FAIL] {$label}\n";
    }
}

echo "Running LaGloire backend unit tests...\n";

// 1. Politique admin unique : seul status === 'admin' accorde les droits administrateur
$member = new Member('Jean Test', 'jean@example.com', 'membre');
check('Member::isAdmin() is false for active member', $member->isAdmin() === false);

$member->setStatus('admin');
check('Member::isAdmin() is true when status is admin', $member->isAdmin() === true);

$member->setStatus('suspended');
check('Member::isAdmin() is false when suspended', $member->isAdmin() === false);

// 2. Signature HMAC-SHA256 de désinscription newsletter
$signer = new NewsletterUnsubscribeSigner('test-secret-key-32-chars-minimum', 'https://lagloire.org');
$url = $signer->buildUrl('  Gladis@Example.COM ');
parse_str((string) parse_url($url, PHP_URL_QUERY), $query);

check('NewsletterUnsubscribeSigner normalizes email in URL', ($query['email'] ?? '') === 'gladis@example.com');
check('NewsletterUnsubscribeSigner validates authentic token', $signer->isValid('gladis@example.com', (string) ($query['token'] ?? '')));
check('NewsletterUnsubscribeSigner rejects tampered token', !$signer->isValid('gladis@example.com', 'tampered-token'));
check('NewsletterUnsubscribeSigner rejects token for different email', !$signer->isValid('other@example.com', (string) ($query['token'] ?? '')));

// 3. JWT Manager : isolation stricte des types de jetons
$jwt = new JwtManager('super-secret-jwt-key-for-unit-tests-only-2026');
$accessToken = $jwt->encode(TokenType::Access, 42, ['pwf' => 'abc']);
$verifyToken = $jwt->encode(TokenType::EmailVerification, 42, ['pwf' => 'abc']);

$decodedAccess = $jwt->decode($accessToken, TokenType::Access);
check('JwtManager decodes valid Access token', $decodedAccess !== null && $decodedAccess['sub'] === 42);
check('JwtManager rejects Access token decoded as PasswordReset', $jwt->decode($accessToken, TokenType::PasswordReset) === null);
check('JwtManager rejects EmailVerification token decoded as Access', $jwt->decode($verifyToken, TokenType::Access) === null);
check('JwtManager decodes valid EmailVerification token', $jwt->decode($verifyToken, TokenType::EmailVerification) !== null);

// 4. Politique de robustesse des mots de passe
$policy = new PasswordPolicy();
$ctx = ['email' => 'jean@example.com', 'fullName' => 'Jean Test'];
check('PasswordPolicy accepts strong password', $policy->validate('K7!mR9#vP2@xQ', $ctx) === []);
check('PasswordPolicy rejects weak password', $policy->validate('short', $ctx) !== []);
check('PasswordPolicy rejects personal info in password', $policy->validate('JeanTest2026!#', $ctx) !== []);

echo "\nResults: {$passed} passed, {$failed} failed.\n";
exit($failed > 0 ? 1 : 0);
