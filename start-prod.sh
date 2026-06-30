#!/usr/bin/env bash
# Launch postgres + adminer in prod mode (see start-dev.sh for why this is
# nearly identical: postgres/adminer don't have a local/dev/prod distinction).
set -e
cd "$(dirname "$0")"
docker compose --env-file .env.prod up -d
