<?php

declare(strict_types=1);

namespace App\EventListener;

use App\Exception\ApiException;
use App\Exception\TooManyRequestsException;
use Psr\Log\LoggerInterface;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\KernelEvents;

/**
 * Convertit les exceptions sur `/api/*` en réponses JSON homogènes, sans exposer
 * de stack trace ni de détails internes SQL/PHP.
 */
#[AsEventListener(event: KernelEvents::EXCEPTION)]
final class ApiExceptionListener
{
    public function __construct(private readonly LoggerInterface $logger)
    {
    }

    public function __invoke(ExceptionEvent $event): void
    {
        $exception = $event->getThrowable();

        if ($exception instanceof ApiException) {
            $response = new JsonResponse(
                ['message' => $exception->getMessage(), ...$exception->getContext()],
                $exception->getStatusCode(),
            );

            if ($exception instanceof TooManyRequestsException) {
                $response->headers->set('Retry-After', (string) ($exception->getContext()['retryAfter'] ?? 60));
            }

            $event->setResponse($response);

            return;
        }

        $path = $event->getRequest()->getPathInfo();
        if (!str_starts_with($path, '/api')) {
            return;
        }

        if ($exception instanceof HttpExceptionInterface) {
            $status = $exception->getStatusCode();
            $message = $status === Response::HTTP_NOT_FOUND
                ? 'Ressource introuvable.'
                : ($status === Response::HTTP_METHOD_NOT_ALLOWED
                    ? 'Méthode HTTP non autorisée.'
                    : 'Requête invalide.');

            $event->setResponse(new JsonResponse(['message' => $message], $status));

            return;
        }

        $this->logger->error('Unhandled API exception on {path}: {message}', [
            'path' => $path,
            'message' => $exception->getMessage(),
        ]);

        $event->setResponse(
            new JsonResponse(
                ['message' => 'Une erreur interne est survenue. Veuillez réessayer ultérieurement.'],
                Response::HTTP_INTERNAL_SERVER_ERROR
            )
        );
    }
}
