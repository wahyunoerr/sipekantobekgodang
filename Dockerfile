# Stage 1: Backend base (PHP 8.4 + FrankenPHP + Composer dependencies)
FROM dunglas/frankenphp:1.14.3-php8.4-bookworm AS backend-base
WORKDIR /var/www/sipekantobekgodang

RUN apt-get update && apt-get install -y --no-install-recommends \
        git unzip zip curl \
        libicu-dev libzip-dev libpng-dev libjpeg-dev libexif-dev \
        libpq-dev libssl-dev zlib1g-dev libonig-dev \
    && rm -rf /var/lib/apt/lists/*

RUN docker-php-ext-install pdo_mysql pdo_pgsql zip bcmath gd intl exif pcntl opcache

RUN pecl install redis && docker-php-ext-enable redis

RUN printf '%s\n' \
        'upload_max_filesize=6M' \
        'post_max_size=32M' \
        'max_file_uploads=20' \
        'memory_limit=256M' \
        'expose_php=Off' \
        > /usr/local/etc/php/conf.d/uploads.ini

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader --no-scripts \
    && composer clear-cache

# Stage 2: Frontend build (Vite + Tailwind + Ziggy from backend-base)
FROM node:20-alpine AS frontend
WORKDIR /var/www/sipekantobekgodang

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY vite.config.cjs tailwind.config.mjs postcss.config.cjs ./
COPY resources/js ./resources/js
COPY resources/css ./resources/css
COPY resources/views ./resources/views
COPY --from=backend-base /var/www/sipekantobekgodang/vendor/tightenco/ziggy ./vendor/tightenco/ziggy
COPY --from=backend-base /var/www/sipekantobekgodang/vendor/laravel/framework/src/Illuminate/Pagination/resources/views ./vendor/laravel/framework/src/Illuminate/Pagination/resources/views

ARG VITE_APP_NAME="SIPEKANTO BEK GODANG"
ENV VITE_APP_NAME=$VITE_APP_NAME

RUN npm run build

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

RUN rm -rf ./bootstrap/ssr
COPY --from=frontend /var/www/sipekantobekgodang/public/build ./public/build
COPY --from=frontend /var/www/sipekantobekgodang/bootstrap/ssr ./bootstrap/ssr

COPY --chmod=0755 docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

RUN mkdir -p storage/app/private storage/app/public storage/app/caddy-data storage/app/caddy-config \
    && cp vendor/laravel/octane/src/Commands/stubs/frankenphp-worker.php public/frankenphp-worker.php \
    && php artisan storage:link \
    && chown -R www-data:www-data storage bootstrap/cache public/build \
    && chmod -R 775 storage bootstrap/cache \
    && chmod 700 storage/app/private

EXPOSE 8001

USER www-data

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["php", "artisan", "octane:start", "--server=frankenphp", "--host=0.0.0.0", "--port=8001", "--max-requests=500"]
