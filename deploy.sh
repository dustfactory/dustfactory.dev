#!/usr/bin/env bash
# Compatibility entrypoint for scheduled and manual Astro publishers.
# Never rebuild directly into the live dist or reset the tunnel.
set -euo pipefail
cd "$(dirname "$0")"
[[ "$(pwd -P)" == "$(realpath -- "$HOME/blog")" ]]
test -d node_modules || { echo "Node dependencies missing; no deployment performed." >&2; exit 1; }
export PATH="/usr/local/bin:$PATH"
# After a verified release, site-release prunes only old verified rollbacks under this lock.
exec "$HOME/bin/site-release" legacy-astro-publish --take-lock
