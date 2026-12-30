<?php

declare(strict_types=1);

namespace App\Service\Payment\Stripe;

use App\Exception\ApiException;
use App\Service\Donation\DonationPaymentSynchronizer;
use Psr\Log\LoggerInterface;
use Stripe\Checkout\Session;
use Stripe\Event;
use Stripe\Exception\SignatureVerificationException;
use Stripe\Webhook;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Response;

/**
 * Vérifie la signature des webhooks Stripe puis délègue le traitement des événements Checkout.
 */
final class StripeWebhookHandler
{
    private const CHECKOUT_EVENTS = [
        Event::CHECKOUT_SESSION_COMPLETED,
        Event::CHECKOUT_SESSION_ASYNC_PAYMENT_SUCCEEDED,
        Event::CHECKOUT_SESSION_ASYNC_PAYMENT_FAILED,
        Event::CHECKOUT_SESSION_EXPIRED,
    ];

    public function __construct(
        private readonly DonationPaymentSynchronizer $synchronizer,
        private readonly LoggerInterface $logger,
        #[Autowire('%env(default::STRIPE_WEBHOOK_SECRET)%')] private readonly ?string $webhookSecret,
    ) {
    }

    public function handle(string $payload, ?string $signature): void
    {
        $event = $this->verify($payload, $signature);

        if (!in_array($event->type, self::CHECKOUT_EVENTS, true)) {
            return;
        }

        $session = $event->data->object;
        if (!$session instanceof Session) {
            return;
        }

        $this->synchronizer->synchronize(
            $session,
            asyncPaymentFailed: $event->type === Event::CHECKOUT_SESSION_ASYNC_PAYMENT_FAILED,
        );
    }

    private function verify(string $payload, ?string $signature): Event
    {
        if ($this->webhookSecret === null || trim($this->webhookSecret) === '') {
            throw new ApiException('Webhook Stripe non configuré.', Response::HTTP_SERVICE_UNAVAILABLE);
        }

        try {
            return Webhook::constructEvent($payload, (string) $signature, $this->webhookSecret);
        } catch (SignatureVerificationException|\UnexpectedValueException $e) {
            $this->logger->warning('Rejected Stripe webhook: {message}', ['message' => $e->getMessage()]);

            throw new ApiException('Signature du webhook invalide.', Response::HTTP_BAD_REQUEST);
        }
    }
}
