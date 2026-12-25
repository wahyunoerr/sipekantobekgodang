# Stage 1: Frontend build (Vite + Tailwind)
FROM node:20-alpine AS frontend
WORKDIR /var/www/sipekantobekgodang

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY vite.config.cjs tailwind.config.mjs postcss.config.cjs ./
COPY resources/js ./resources/js
COPY resources/css ./resources/css
COPY resources/views ./resources/views

ARG VITE_APP_NAME="SIPEKANTO BEK GODANG"
ARG VITE_REVERB_APP_KEY=""
ARG VITE_REVERB_HOST=""
ARG VITE_REVERB_PORT="443"
ARG VITE_REVERB_SCHEME="https"
ENV VITE_APP_NAME=$VITE_APP_NAME \
    VITE_REVERB_APP_KEY=$VITE_REVERB_APP_KEY \
    VITE_REVERB_HOST=$VITE_REVERB_HOST \
    VITE_REVERB_PORT=$VITE_REVERB_PORT \
    VITE_REVERB_SCHEME=$VITE_REVERB_SCHEME

RUN npm run build

# Stage 2: Backend base (PHP 8.4 + FrankenPHP + Composer dependencies)
FROM dunglas/frankenphp:1.1-php8.4 AS backend-base
WORKDIR /var/www/sipekantobekgodang

RUN apt-get update && apt-get install -y --no-install-recommends \
        git unzip zip curl \
        libicu-dev libzip-dev libpng-dev libjpeg-dev libexif-dev \
        libpq-dev libssl-dev zlib1g-dev libonig-dev \
    && rm -rf /var/lib/apt/lists/*

RUN docker-php-ext-install pdo_mysql pdo_pgsql zip bcmath gd intl exif pcntl opcache

RUN pecl install redis && docker-php-ext-enable redis

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader --no-scripts \
    && composer clear-cache

# Stage 3: Development
FROM backend-base AS development

RUN composer install --no-interaction --prefer-dist --optimize-autoloader --no-scripts

ENV APP_ENV=local APP_DEBUG=true

EXPOSE 8000

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]

# Stage 4: Production
FROM backend-base AS production

ENV APP_ENV=production APP_DEBUG=false

COPY . .

COPY --from=frontend /var/www/sipekantobekgodang/public/build ./public/build

COPY --chmod=0755 docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

RUN mkdir -p storage/app/private storage/app/public storage/app/caddy-data storage/app/caddy-config \
    && php artisan storage:link \
    && chown -R www-data:www-data storage bootstrap/cache public/build \
    && chmod -R 775 storage bootstrap/cache \
    && chmod 700 storage/app/private

EXPOSE 8001 8080

USER www-data

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["php", "artisan", "octane:start", "--server=frankenphp", "--host=0.0.0.0", "--port=8001", "--max-requests=500"]
