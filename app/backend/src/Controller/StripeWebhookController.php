<?php

declare(strict_types=1);

namespace App\Controller;

use App\Service\Payment\Stripe\StripeWebhookHandler;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Point d'entrée des webhooks Stripe (signature vérifiée par {@see StripeWebhookHandler}).
 */
#[AsController]
final class StripeWebhookController
{
    public function __construct(private readonly StripeWebhookHandler $handler)
    {
    }

    #[Route('/api/stripe/webhook', name: 'api_stripe_webhook', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        $this->handler->handle($request->getContent(), $request->headers->get('Stripe-Signature'));

        return new Response(null, Response::HTTP_NO_CONTENT);
    }
}
