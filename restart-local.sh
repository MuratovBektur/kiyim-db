#!/usr/bin/env bash
# Stop then start postgres + adminer in local mode.
set -e
cd "$(dirname "$0")"
docker compose --env-file .env.local down
docker compose --env-file .env.local up -d
