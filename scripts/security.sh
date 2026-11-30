#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node --test tests/meals/{auth,http,import,recipe,store,member-http,member-scope,identity,hosted,infrastructure}.test.mjs
node scripts/meal-secret-scan.mjs
bash scripts/smoke.sh
echo 'LOCAL SECURITY CHECKS PASSED (dependency audit is separate)'
