#!/bin/bash
set -e

echo "PHP-FPM entrypoint..."

# Verifier si le projet Symfony existe
if [ ! -f "composer.json" ]; then
    echo "Pas de projet Symfony detecte..."
    echo "Lance : docker compose exec php composer create-project symfony/skeleton ."
    echo "Demarrage de PHP-FPM en mode attente..."
    exec "$@"
fi

# Installer les dependances si vendor/ est vide
if [ ! -d "vendor" ] || [ ! -f "vendor/autoload.php" ]; then
    echo "Installation des dependances Composer..."
    if [ "$APP_ENV" = "prod" ]; then
        composer install --no-interaction --optimize-autoloader --no-dev --classmap-authoritative
    else
        composer install --no-interaction --optimize-autoloader
    fi
fi

# Migrations
if [ -d "migrations" ]; then
    echo "Migrations..."
    php bin/console doctrine:migrations:migrate --no-interaction --allow-no-migration 2>/dev/null || true
fi

# Gestion du cache
if [ "$APP_ENV" = "prod" ]; then
    echo "Cache warmup (prod)..."
    php bin/console cache:warmup --no-interaction 2>/dev/null || true
else
    echo "Cache clear (dev)..."
    php bin/console cache:clear --no-interaction 2>/dev/null || true
fi

# Permissions (en root, PHP-FPM switch vers www-data via www.conf)
chown -R www-data:www-data var/ 2>/dev/null || true

echo "Pret !"
exec "$@"