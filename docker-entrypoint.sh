#!/usr/bin/env bash
set -euo pipefail

# Require an explicit APP_KEY in production; only auto-generate in non-production environments
if [ -z "${APP_KEY:-}" ]; then
    if [ "${APP_ENV:-production}" = "production" ]; then
        echo "ERROR: APP_KEY must be set in production." >&2
        exit 1
    fi
    php artisan key:generate --force --no-interaction || true
fi

# Cache configuration for production performance
php artisan config:cache --no-interaction || true
php artisan route:cache --no-interaction || true
php artisan view:cache --no-interaction || true
php artisan storage:link --no-interaction || true

# Run pending migrations (fail fast on error in production)
php artisan migrate --no-interaction --force

# Hand off to the entry command (e.g. octane:start)
exec "$@"
