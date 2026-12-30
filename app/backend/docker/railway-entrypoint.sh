#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-8080}"

sed -ri "s/Listen 80/Listen ${PORT}/" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

php bin/console cache:clear --no-warmup --env="${APP_ENV:-prod}" || true
php bin/console cache:warmup --env="${APP_ENV:-prod}" || true

if [ -n "${DATABASE_URL:-}" ]; then
  php bin/console doctrine:migrations:migrate --no-interaction --allow-no-migration
fi

chown -R www-data:www-data var

exec apache2-foreground
