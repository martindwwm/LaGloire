FROM php:8.2-apache

# Dépendances système et extensions PHP requises par Symfony + MySQL + Redis
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    unzip \
    libicu-dev \
    libzip-dev \
    && docker-php-ext-install -j$(nproc) intl pdo_mysql opcache zip bcmath \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && a2enmod rewrite headers \
    && rm -rf /var/lib/apt/lists/*

# Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Configuration Apache pointant sur /public
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf \
    && sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf \
    && printf '<Directory /var/www/html/public>\n    AllowOverride All\n    Require all granted\n    FallbackResource /index.php\n</Directory>\n' > /etc/apache2/conf-available/symfony.conf \
    && a2enconf symfony

# Dépendances Composer (COMPOSER_ALLOW_SUPERUSER=1 indispensable pour que le plugin symfony/runtime génère vendor/autoload_runtime.php)
ENV COMPOSER_ALLOW_SUPERUSER=1
ENV APP_ENV=prod
COPY composer.json composer.lock symfony.lock ./
RUN composer install --no-dev --no-scripts --prefer-dist --no-interaction

# Code source
COPY . .
RUN test -f .env || touch .env \
    && composer dump-autoload --no-dev --optimize --classmap-authoritative \
    && test -f vendor/autoload_runtime.php \
    && mkdir -p var/cache var/log \
    && chown -R www-data:www-data var

# Script de démarrage : adapte le port Railway ($PORT), exécute les migrations et lance Apache
COPY docker/railway-entrypoint.sh /usr/local/bin/railway-entrypoint
RUN chmod +x /usr/local/bin/railway-entrypoint

EXPOSE 8080
ENTRYPOINT ["railway-entrypoint"]
