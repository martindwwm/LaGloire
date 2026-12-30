<?php

declare(strict_types=1);

namespace App\Controller;

use App\Entity\Member;
use App\Repository\MemberRepository;
use App\Security\AuthCookieFactory;
use App\Security\AuthRateLimiter;
use App\Security\AuthSessionManager;
use App\Security\Jwt\TokenType;
use App\Security\MemberTokenService;
use App\Security\Password\PasswordHasher;
use App\Security\RequestMemberResolver;
use App\Security\TokenRevocationStore;
use App\Service\Auth\MemberRegistrationService;
use App\Service\Auth\PasswordResetService;
use App\Service\Mail\EmailVerificationMailer;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/auth')]
class AuthController extends AbstractController
{
    public function __construct(
        private readonly MemberRepository $members,
        private readonly MemberRegistrationService $registration,
        private readonly AuthSessionManager $authSession,
        private readonly AuthRateLimiter $rateLimiter,
        private readonly RequestMemberResolver $memberResolver,
        private readonly PasswordHasher $passwordHasher,
        private readonly PasswordResetService $passwordReset,
        private readonly EmailVerificationMailer $emailVerificationMailer,
        private readonly MemberTokenService $tokens,
        private readonly AuthCookieFactory $cookies,
        private readonly TokenRevocationStore $revocationStore,
        private readonly EntityManagerInterface $em,
    ) {
    }

    #[Route('/register', name: 'api_auth_register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $member = $this->registration->register($data, true);

        try {
            $this->emailVerificationMailer->sendVerification($member);
        } catch (\Throwable) {
            // Ne bloque pas l'inscription en cas d'erreur SMTP temporaire
        }

        return $this->createSessionResponse($member, $request, Response::HTTP_CREATED);
    }

    #[Route('/verify-email', name: 'api_auth_verify_email', methods: ['GET'])]
    public function verifyEmail(Request $request): Response
    {
        $token = (string) $request->query->get('token', '');
        $member = $token !== '' ? $this->tokens->resolveMember($token, TokenType::EmailVerification) : null;

        if ($member === null) {
            return new Response(
                '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Lien expiré</title></head><body style="font-family:sans-serif;background:#070e24;color:#f8fafc;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;"><div style="max-width:460px;background:#0d1938;border:1px solid rgba(59,130,246,0.3);border-radius:16px;padding:32px;text-align:center;"><h1 style="color:#fde047;margin:0 0 12px;font-size:20px;">Lien invalide ou expiré</h1><p style="color:#94a3b8;line-height:1.6;">Demandez un nouveau lien de confirmation depuis votre Espace Membre.</p><a href="/espace-membre" style="display:inline-block;margin-top:18px;padding:10px 22px;border-radius:999px;background:#eab308;color:#070e24;font-weight:700;text-decoration:none;">Mon Espace Membre</a></div></body></html>',
                Response::HTTP_BAD_REQUEST,
                ['Content-Type' => 'text/html; charset=UTF-8']
            );
        }

        $member->markEmailVerified();
        $this->em->flush();

        return new Response(
            '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>E-mail confirmé — LaGloire de Dieu</title></head><body style="font-family:sans-serif;background:#070e24;color:#f8fafc;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;"><div style="max-width:480px;background:#0d1938;border:1px solid rgba(251,191,36,0.35);border-radius:16px;padding:36px;text-align:center;"><h1 style="color:#fde047;margin:0 0 12px;font-size:22px;">Adresse e-mail confirmée ✓</h1><p style="color:#cbd5e1;line-height:1.65;">Merci <strong>' . htmlspecialchars($member->getFullName(), ENT_QUOTES, 'UTF-8') . '</strong> ! Votre adresse e-mail est désormais vérifiée.</p><a href="/espace-membre" style="display:inline-block;margin-top:20px;padding:10px 22px;border-radius:999px;background:#eab308;color:#070e24;font-weight:700;text-decoration:none;">Accéder à mon Espace Membre</a></div></body></html>',
            Response::HTTP_OK,
            ['Content-Type' => 'text/html; charset=UTF-8']
        );
    }

    #[Route('/resend-verification', name: 'api_auth_resend_verification', methods: ['POST'])]
    public function resendVerification(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Session expirée.'], Response::HTTP_UNAUTHORIZED);
        }
        if ($member->isEmailVerified()) {
            return $this->json(['status' => 'already_verified']);
        }

        $this->emailVerificationMailer->sendVerification($member);

        return $this->json(['status' => 'sent']);
    }

    #[Route('/login', name: 'api_auth_login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');
        $ip = (string) ($request->getClientIp() ?? 'unknown');

        $this->rateLimiter->assertLoginAllowed($ip, $email);

        $member = $this->members->findByEmail($email);
        $hash = $member?->getPasswordHash();
        if ($member === null || !$this->passwordHasher->verify($password, $hash)) {
            $this->rateLimiter->recordLoginFailure($ip, $email);

            return $this->json(['message' => 'Identifiants incorrects.'], Response::HTTP_UNAUTHORIZED);
        }

        if ($member->isSuspended()) {
            return $this->json(
                ['message' => 'Ce compte a été suspendu par un administrateur.'],
                Response::HTTP_FORBIDDEN
            );
        }

        $this->rateLimiter->clearLoginFailures($ip, $email);

        if ($hash !== null && $this->passwordHasher->needsRehash($hash)) {
            $this->members->savePassword($member, $password);
        }

        return $this->createSessionResponse($member, $request);
    }

    #[Route('/logout', name: 'api_auth_logout', methods: ['POST'])]
    public function logout(Request $request): JsonResponse
    {
        $token = $this->cookies->extractToken($request);
        if ($token !== null) {
            $this->revocationStore->revoke($token);
        }

        return $this->authSession->close($this->json(['status' => 'ok']), $request);
    }

    #[Route('/me', name: 'api_auth_me', methods: ['GET'])]
    public function me(Request $request): JsonResponse
    {
        if (!$member = $this->memberResolver->resolve($request)) {
            return $this->json(['message' => 'Non authentifié.'], Response::HTTP_UNAUTHORIZED);
        }

        return $this->json(['status' => 'ok', 'user' => $member->toPublicArray()]);
    }

    #[Route('/forgot-password', name: 'api_auth_forgot_password', methods: ['POST'])]
    public function forgotPassword(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $email = strtolower(trim((string) ($data['email'] ?? '')));

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->json(['message' => 'Veuillez saisir une adresse e-mail valide.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $this->rateLimiter->consumeForgotPasswordQuota((string) ($request->getClientIp() ?? 'unknown'), $email);
        $this->passwordReset->requestReset($email, $request->headers->get('Origin'));

        return $this->json([
            'status' => 'ok',
            'message' => 'Si un compte membre est associé à cette adresse, un lien de réinitialisation vient de vous être envoyé par e-mail.',
        ]);
    }

    #[Route('/reset-password/verify', name: 'api_auth_reset_password_verify', methods: ['GET'])]
    public function verifyResetToken(Request $request): JsonResponse
    {
        $token = trim((string) $request->query->get('token', ''));
        $meta = $this->passwordReset->verifyToken($token);

        return $this->json(['status' => 'ok', ...$meta]);
    }

    #[Route('/reset-password', name: 'api_auth_reset_password', methods: ['POST'])]
    public function resetPassword(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $token = trim((string) ($data['token'] ?? ''));
        $password = (string) ($data['password'] ?? '');

        $member = $this->passwordReset->resetPassword($token, $password);

        return $this->createSessionResponse($member, $request);
    }

    private function createSessionResponse(Member $member, Request $request, int $status = Response::HTTP_OK): JsonResponse
    {
        $response = $this->json(['status' => 'ok', 'user' => $member->toPublicArray()], $status);

        return $this->authSession->open($response, $member, $request);
    }
}
