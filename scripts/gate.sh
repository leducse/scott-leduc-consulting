#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node --test tests/meals/*.test.mjs
./node_modules/.bin/tsc --noEmit
npm run lint -- --quiet
node scripts/meal-secret-scan.mjs
echo 'GATE PASSED'
