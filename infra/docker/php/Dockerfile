FROM php:8.2-fpm-alpine AS php_base

# Dépendances système
RUN apk add --no-cache \
    bash \
    git \
    icu-dev \
    libzip-dev \
    linux-headers \
    mysql-client \
    $PHPIZE_DEPS

# Extensions PHP
RUN docker-php-ext-install \
    intl \
    pdo_mysql \
    opcache \
    zip \
    bcmath \
    sockets

# Extensions PECL
RUN pecl install redis apcu \
    && docker-php-ext-enable redis apcu

# Nettoyage
RUN apk del $PHPIZE_DEPS && rm -rf /tmp/pear

# Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Configurations
COPY infra/docker/php/php.ini /usr/local/etc/php/php.ini
COPY infra/docker/php/www.conf /usr/local/etc/php-fpm.d/www.conf
COPY infra/docker/php/scripts/docker-entrypoint.sh /usr/local/bin/docker-entrypoint
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint && chmod +x /usr/local/bin/docker-entrypoint

# Répertoire de travail
WORKDIR /var/www/html

ENTRYPOINT [ "docker-entrypoint" ]
CMD [ "php-fpm" ]

# Cible DEV
FROM php_base AS php_dev

USER root

COPY infra/docker/php/php-dev.ini /usr/local/etc/php/conf.d/php-dev.ini

RUN apk add --no-cache $PHPIZE_DEPS linux-headers \
    && pecl install xdebug \
    && docker-php-ext-enable xdebug \
    && apk del $PHPIZE_DEPS

ENV APP_ENV=dev

# Cible PROD
FROM php_base AS php_prod

ENV APP_ENV=prod