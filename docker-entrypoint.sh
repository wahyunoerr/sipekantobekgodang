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

# Cache configuration for production performance (fail fast on error)
php artisan config:cache --no-interaction
php artisan route:cache --no-interaction
php artisan view:cache --no-interaction
[ -L public/storage ] || php artisan storage:link --no-interaction

# Run pending migrations (fail fast on error in production)
php artisan migrate --no-interaction --force

# Hand off to the entry command (e.g. octane:start)
exec "$@"
