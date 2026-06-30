#!/usr/bin/env bash
# Stop then start postgres + adminer in dev mode.
set -e
cd "$(dirname "$0")"
docker compose --env-file .env.dev down
docker compose --env-file .env.dev up -d
