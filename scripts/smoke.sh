#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/meals-smoke.mjs "$@"
