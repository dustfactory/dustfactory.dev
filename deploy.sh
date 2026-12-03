#!/usr/bin/env bash
# Build the blog. Funnel serves /home/doyou/blog/dist at "/blog" (landing page is at "/").
set -euo pipefail
cd "$(dirname "$0")"
export PATH="/usr/local/bin:$PATH"
[ -d node_modules ] || npm ci --no-audit --no-fund
npm run build
sudo tailscale funnel --bg --yes --set-path /blog "$(pwd)/dist" >/dev/null
sudo tailscale funnel status
