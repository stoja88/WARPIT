#!/usr/bin/env sh
set -e

# Ensure prisma client is generated (in case build skipped it)
if [ ! -d "node_modules/.prisma" ]; then
  echo "Prisma client not found, generating..."
  npx prisma generate || true
fi

DB_HOST=${DB_HOST:-db}
DB_PORT=${DB_PORT:-5432}

echo "Esperando a la base de datos ${DB_HOST}:${DB_PORT}..."
until nc -z "$DB_HOST" "$DB_PORT"; do
  sleep 1
  echo "Esperando..."
done

echo "Aplicando migraciones (o sincronizando esquema)..."
# Intenta aplicar migraciones; si no hay, igualmente sincroniza el esquema
npx prisma migrate deploy || true
npx prisma db push || true

# Seed idempotente
npm run seed || true

exec "$@"

