<?php

declare(strict_types=1);

namespace App\EventListener;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\KernelEvents;

/**
 * Défense CSRF en profondeur : vérifie que l'en-tête Origin (ou Referer) des requêtes
 * mutantes `/api/*` correspond à l'origine autorisée (hors webhook Stripe signé).
 */
#[AsEventListener(event: KernelEvents::REQUEST, priority: 20)]
final class ApiOriginGuardListener
{
    private const MUTATING_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];

    public function __construct(
        #[Autowire(env: 'FRONTEND_URL')]
        private readonly string $frontendUrl = 'http://localhost',
        #[Autowire(env: 'default::CORS_ALLOW_ORIGINS')]
        private readonly ?string $extraOrigins = null,
    ) {
    }

    public function __invoke(RequestEvent $event): void
    {
        if (!$event->isMainRequest()) {
            return;
        }

        $request = $event->getRequest();
        $path = $request->getPathInfo();
        if (
            !str_starts_with($path, '/api')
            || $path === '/api/stripe/webhook'
            || !in_array($request->getMethod(), self::MUTATING_METHODS, true)
        ) {
            return;
        }

        $source = (string) ($request->headers->get('Origin') ?: $request->headers->get('Referer') ?: '');
        if ($source === '') {
            return;
        }

        $sourceOrigin = self::extractOrigin($source);
        if ($sourceOrigin === null) {
            $event->setResponse(new JsonResponse(['message' => 'Origine de requête invalide.'], Response::HTTP_FORBIDDEN));

            return;
        }

        $host = strtolower($request->getHttpHost());
        $allowed = [
            self::extractOrigin($request->getSchemeAndHttpHost()),
            $host !== '' ? 'https://' . $host : null,
            self::extractOrigin($this->frontendUrl),
            'http://localhost',
            'http://localhost:5173',
            'http://127.0.0.1',
            'http://127.0.0.1:5173',
        ];

        if ($this->extraOrigins !== null && trim($this->extraOrigins) !== '') {
            foreach (explode(',', $this->extraOrigins) as $item) {
                $allowed[] = self::extractOrigin($item);
            }
        }

        $allowed = array_filter($allowed);

        if (!in_array($sourceOrigin, $allowed, true)) {
            $event->setResponse(
                new JsonResponse(['message' => 'Requête cross-origin refusée.'], Response::HTTP_FORBIDDEN)
            );
        }
    }

    private static function extractOrigin(string $url): ?string
    {
        $parts = parse_url(trim($url));
        if (!is_array($parts) || empty($parts['scheme']) || empty($parts['host'])) {
            return null;
        }

        $origin = strtolower($parts['scheme']) . '://' . strtolower($parts['host']);
        if (isset($parts['port']) && !in_array((int) $parts['port'], [80, 443], true)) {
            $origin .= ':' . (int) $parts['port'];
        }

        return $origin;
    }
}
