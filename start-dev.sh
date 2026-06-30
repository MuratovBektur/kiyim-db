#!/usr/bin/env bash
# Launch postgres + adminer in dev mode.
# Postgres/Adminer have no dev-specific behaviour, so this is identical to
# start-local.sh / start-prod.sh apart from which env file it reads — kept
# separate so every project exposes the same three entry points.
set -e
cd "$(dirname "$0")"
docker compose --env-file .env.dev up -d
