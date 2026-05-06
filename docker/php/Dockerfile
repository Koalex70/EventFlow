FROM php:8.3-fpm-alpine

WORKDIR /var/www/app

RUN apk add --no-cache \
    bash \
    git \
    icu-dev \
    libzip-dev \
    postgresql-dev \
    rabbitmq-c-dev \
    unzip \
    $PHPIZE_DEPS \
    && docker-php-ext-install \
    intl \
    opcache \
    pdo \
    pdo_pgsql \
    zip \
    && pecl install redis amqp \
    && docker-php-ext-enable redis amqp \
    && rm -rf /tmp/pear

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

CMD ["php-fpm"]
