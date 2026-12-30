<?php

namespace App\Controller;

use App\Security\AuthRateLimiter;
use App\Security\RequestMemberResolver;
use App\Service\Donation\DonationCheckoutService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class DonationController extends AbstractController
{
    public function __construct(
        private readonly DonationCheckoutService $checkout,
        private readonly RequestMemberResolver $memberResolver,
        private readonly AuthRateLimiter $rateLimiter,
    ) {
    }

    #[Route('/api/donations', name: 'api_donations_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $this->rateLimiter->consumePublicActionQuota((string) ($request->getClientIp() ?? 'unknown'), 'donations', 12);
        $payload = json_decode($request->getContent(), true) ?? [];
        $donor = is_array($payload['donor'] ?? null) ? $payload['donor'] : [];
        $email = strtolower(trim((string) ($donor['email'] ?? '')));

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->json(['message' => 'Une adresse e-mail valide est requise pour le suivi du don.'], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        return $this->json(
            $this->checkout->submit($payload, $this->memberResolver->resolve($request)),
            Response::HTTP_CREATED
        );
    }

    /**
     * Aperçu du montant qui sera réellement débité via Stripe (conversion de devise incluse).
     */
    #[Route('/api/donations/quote', name: 'api_donations_quote', methods: ['GET'])]
    public function quote(Request $request): JsonResponse
    {
        return $this->json(
            $this->checkout->quote($request->query->get('amount'), $request->query->get('currency'))->toArray()
        );
    }

    /**
     * Statut d'un paiement au retour de Stripe Checkout (`session_id` fourni par Stripe dans l'URL de succès).
     */
    #[Route(
        '/api/donations/checkout/{sessionId}',
        name: 'api_donations_checkout_status',
        requirements: ['sessionId' => 'cs_(test|live)_[A-Za-z0-9]+'],
        methods: ['GET']
    )]
    public function checkoutStatus(string $sessionId): JsonResponse
    {
        return $this->json($this->checkout->checkoutStatus($sessionId));
    }
}
