#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node --test tests/meals/auth.test.mjs tests/meals/http.test.mjs tests/meals/import.test.mjs tests/meals/recipe.test.mjs tests/meals/store.test.mjs
node scripts/meal-secret-scan.mjs
bash scripts/smoke.sh
echo 'LOCAL SECURITY CHECKS PASSED (dependency audit is separate)'
