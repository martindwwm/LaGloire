<?php

namespace App\Controller;

use App\Repository\ContactRepository;
use App\Security\AuthRateLimiter;
use App\Security\RequestMemberResolver;
use App\Service\Mail\NewsletterUnsubscribeSigner;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ContactController extends AbstractController
{
    public function __construct(
        private readonly ContactRepository $contacts,
        private readonly RequestMemberResolver $memberResolver,
        private readonly NewsletterUnsubscribeSigner $unsubscribeSigner,
        private readonly AuthRateLimiter $rateLimiter,
    ) {
    }

    #[Route('/api/contact', name: 'api_contact_create', methods: ['POST'])]
    public function contact(Request $request): JsonResponse
    {
        $this->rateLimiter->consumePublicActionQuota((string) ($request->getClientIp() ?? 'unknown'), 'contact', 8);
        $data = json_decode($request->getContent(), true) ?? [];
        $name = trim((string) ($data['name'] ?? ''));
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $message = trim((string) ($data['message'] ?? ''));

        if (mb_strlen($name) < 2) {
            return $this->json(['message' => 'Veuillez indiquer votre nom (2 caractères minimum).'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->json(['message' => 'Adresse e-mail invalide.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }
        if (mb_strlen($message) < 10) {
            return $this->json(['message' => 'Votre message doit contenir au moins 10 caractères.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        return $this->json(
            $this->contacts->createMessage($name, $email, $message, $this->memberResolver->resolve($request)),
            Response::HTTP_CREATED
        );
    }

    #[Route('/api/newsletter', name: 'api_newsletter_subscribe', methods: ['POST'])]
    public function newsletter(Request $request): JsonResponse
    {
        $this->rateLimiter->consumePublicActionQuota((string) ($request->getClientIp() ?? 'unknown'), 'newsletter', 10);
        $data = json_decode($request->getContent(), true) ?? [];
        $email = strtolower(trim((string) ($data['email'] ?? '')));

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->json(['message' => 'Adresse e-mail invalide.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        return $this->json(
            $this->contacts->subscribeNewsletter($email, $this->memberResolver->resolve($request)),
            Response::HTTP_CREATED
        );
    }

    #[Route('/api/newsletter/unsubscribe', name: 'api_newsletter_unsubscribe', methods: ['GET'])]
    public function unsubscribeNewsletter(Request $request): Response
    {
        $email = strtolower(trim((string) $request->query->get('email', '')));
        $token = (string) $request->query->get('token', '');

        if (!$this->unsubscribeSigner->isValid($email, $token)) {
            return new Response(
                '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Lien invalide</title></head><body style="font-family:sans-serif;background:#070e24;color:#f8fafc;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;"><div style="max-width:460px;background:#0d1938;border:1px solid rgba(59,130,246,0.3);border-radius:16px;padding:32px;text-align:center;"><h1 style="color:#fde047;margin:0 0 12px;font-size:20px;">Lien de désinscription invalide</h1><p style="color:#94a3b8;line-height:1.6;">Ce lien n’est pas valide ou a été modifié.</p></div></body></html>',
                Response::HTTP_BAD_REQUEST,
                ['Content-Type' => 'text/html; charset=UTF-8']
            );
        }

        $this->contacts->subscribeNewsletter($email, null, false);
        $safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

        return new Response(
            '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Désinscription confirmée — LaGloire de Dieu</title></head><body style="font-family:sans-serif;background:#070e24;color:#f8fafc;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;"><div style="max-width:480px;background:#0d1938;border:1px solid rgba(251,191,36,0.35);border-radius:16px;padding:36px;text-align:center;"><h1 style="color:#fde047;margin:0 0 12px;font-size:22px;">Désinscription confirmée</h1><p style="color:#cbd5e1;line-height:1.65;">L’adresse <strong>' . $safeEmail . '</strong> a bien été retirée de notre liste de diffusion. Vous ne recevrez plus la lettre spirituelle de LaGloire de Dieu.</p><a href="/" style="display:inline-block;margin-top:20px;padding:10px 22px;border-radius:999px;background:#eab308;color:#070e24;font-weight:700;text-decoration:none;">Retour au site</a></div></body></html>',
            Response::HTTP_OK,
            ['Content-Type' => 'text/html; charset=UTF-8']
        );
    }
}
