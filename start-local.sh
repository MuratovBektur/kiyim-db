#!/usr/bin/env bash
# Local mode. Postgres/Adminer have no hot-reload concept and no built
# artifact, so local/dev/prod are byte-identical here — kept as separate
# files purely so every project exposes the same three entry points.
set -e
cd "$(dirname "$0")"
docker compose --env-file .env.local up -d
