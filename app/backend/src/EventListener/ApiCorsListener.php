<?php

declare(strict_types=1);

namespace App\EventListener;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\KernelEvents;

/**
 * Gère les en-têtes CORS (avec credentials pour le cookie HttpOnly) sur `/api/*`
 * afin de permettre au frontend (Vercel, domaine final ou dev local) de dialoguer
 * avec l'API (Railway ou serveur dédié) en toute sécurité.
 */
final class ApiCorsListener
{
    public function __construct(
        #[Autowire(env: 'FRONTEND_URL')]
        private readonly string $frontendUrl = 'http://localhost',
        #[Autowire(env: 'default::CORS_ALLOW_ORIGINS')]
        private readonly ?string $extraOrigins = null,
    ) {
    }

    #[AsEventListener(event: KernelEvents::REQUEST, priority: 30)]
    public function onKernelRequest(RequestEvent $event): void
    {
        if (!$event->isMainRequest()) {
            return;
        }

        $request = $event->getRequest();
        if (!str_starts_with($request->getPathInfo(), '/api') || $request->getMethod() !== 'OPTIONS') {
            return;
        }

        $origin = $this->resolveAllowedOrigin((string) $request->headers->get('Origin', ''));
        $response = new Response('', Response::HTTP_NO_CONTENT);
        if ($origin !== null) {
            $this->applyHeaders($response, $origin);
        }

        $event->setResponse($response);
    }

    #[AsEventListener(event: KernelEvents::RESPONSE, priority: 0)]
    public function onKernelResponse(ResponseEvent $event): void
    {
        if (!$event->isMainRequest()) {
            return;
        }

        $request = $event->getRequest();
        if (!str_starts_with($request->getPathInfo(), '/api')) {
            return;
        }

        $origin = $this->resolveAllowedOrigin((string) $request->headers->get('Origin', ''));
        if ($origin !== null) {
            $this->applyHeaders($event->getResponse(), $origin);
        }
    }

    private function applyHeaders(Response $response, string $origin): void
    {
        $response->headers->set('Access-Control-Allow-Origin', $origin);
        $response->headers->set('Access-Control-Allow-Credentials', 'true');
        $response->headers->set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        $response->headers->set('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization');
        $response->headers->set('Access-Control-Max-Age', '3600');
        $response->headers->set('Vary', 'Origin', false);
    }

    private function resolveAllowedOrigin(string $originHeader): ?string
    {
        $normalized = self::normalizeOrigin($originHeader);
        if ($normalized === null) {
            return null;
        }

        $allowed = [
            self::normalizeOrigin($this->frontendUrl),
            'http://localhost',
            'http://localhost:5173',
            'http://127.0.0.1',
            'http://127.0.0.1:5173',
        ];

        if ($this->extraOrigins !== null && trim($this->extraOrigins) !== '') {
            foreach (explode(',', $this->extraOrigins) as $item) {
                $allowed[] = self::normalizeOrigin($item);
            }
        }

        return in_array($normalized, array_filter($allowed), true) ? $normalized : null;
    }

    private static function normalizeOrigin(string $url): ?string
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
