#!/usr/bin/env bash
# Stop then start postgres + adminer in prod mode.
set -e
cd "$(dirname "$0")"
docker compose --env-file .env.prod down
docker compose --env-file .env.prod up -d
