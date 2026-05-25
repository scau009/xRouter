FROM php:8.3-fpm-alpine AS app_php

# System deps
RUN apk add --no-cache \
    unzip \
    git \
    curl \
    linux-headers

# PHP extensions
RUN docker-php-ext-install pdo_mysql bcmath opcache

# Redis extension
RUN apk add --no-cache autoconf g++ make \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && apk del autoconf g++ make

# Composer
COPY --from=composer:2.9 /usr/bin/composer /usr/bin/composer

WORKDIR /app/backend

EXPOSE 9000

CMD ["php-fpm"]
