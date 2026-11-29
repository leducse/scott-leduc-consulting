# Household meal planner
Mode: autonomous   Depth: M   Branch: meal-survey
Gate: `bash scripts/gate.sh`   Checks: security, property, resiliency

## Problem
Scott proposes simple dinners, Amy answers a mobile survey, and the household gets
a varied week, an accurate shopping list, and cooking/preparation instructions.
Use the existing Decision Layer application. The user explicitly removed swiping
and requested mini-aidlc-auto and mini-test-auto execution on November 29, 2026.

## Current state
- Next 16 / React 19 / TypeScript / Tailwind 4, Amplify documented hosting.
- `/apps` uses subdomain rewrites; SiteShell surrounds most pages with site chrome.
- Contact POST validates input and calls SES; its success-on-error fallback is unsuitable for meal messages.
- Existing AWS signing/credential packages can support DynamoDB without a new dependency.
- At inception no meal storage, auth, tests or test gate existed; the local feature now passes 39 tests and build.
- Isolated local clone at 4c09470; unrelated source-checkout edits remain untouched.

## Approach and assumptions
- Private single-household app; owner session and expiring, revocable, week-scoped selector links.
- Five dinners, two servings, America/New_York; settings are editable. No inferred allergy clearance.
- Existing packages and Node's test runner only. No remote writes, sends, deploy, or purchases during build.
- Local file persistence for development; conditional DynamoDB writes for hosted use.
- Source-backed recipe links and explicitly labeled household adaptations; images require recorded permission.
- Online import creates a review draft. Missing quantities/timing cannot enter a final plan.
- Email adapter and scheduled reminder endpoint are implemented with injected fakes for tests.
- Retailer integration starts with store-grouped export and checkout handoff, never simulated purchases.
- No LLM needed for this deterministic first version. A future catalog generator must pass the same validator.

## Slices
Each numbered slice is an independently gated commit; additional UI pieces are
planned separately to keep changes under 400 lines, excluding recipe fixtures.
- [x] 0. Test harness and recipe contract: `recipe.test.mjs` rejects mushrooms, unsupported proteins, and 60-minute dinners.
- [x] 1. Preferences and planner: `planner.test.mjs` proves vetoes, week boundaries, refill, and protein ordering.
- [x] 2. Groceries and preparation: `groceries.test.mjs` proves quantity, expiry, package, and reminder calculations.
- [x] 3. Household commands: `state.test.mjs` proves finalization, history, settings, and optimistic revisions.
- [x] 4. Private access: `auth.test.mjs` proves tamper, expiry, scope, and CSRF rejection.
- [x] 5. Durable stores: `store.test.mjs` proves file persistence and conditional DynamoDB behavior with fakes.
- [x] 6. API integration: `http.test.mjs` proves owner/selector boundaries and input/error handling.
- [x] 7. Simple meal survey: browser smoke proves choices, rejection/refill, saved state, and source details.
- [x] 8. Plan and grocery views: browser smoke proves finalization, shopping, pantry, and cooked/skipped controls.
- [x] 9. Settings and recipe review: `import.test.mjs` plus browser smoke prove safe draft import and validated publication.
- [x] 10. Sharing and reminders: `notifications.test.mjs` proves scoped links, deduplication, and obsolete-notice cancellation.
- [ ] 11. Edge cases, security, and release audit: local tests/build/browser/security pass; dependency tier remains blocked pending remediation approval (see docs/meals/DEPENDENCY_AUDIT.md).

## Production next steps
1. Approve dependency updates and a private install; rerun every tier until the critical/high audit findings are resolved.
2. Configure hosted identity/abuse controls, private secrets and a DynamoDB table with least-privilege GetItem/conditional PutItem; verify a non-production integration before deployment.
3. Verify SES sender/recipient permissions and enable delivery only after approved live checks. Provision a worker/scheduler and receipt reconciliation; no live schedule exists.
4. Confirm household restrictions, count, servings, budget, dinner time, leftover/storage and notification policies through the app. Review count-based scaling and equipment capacity.
5. Verify retailer accounts, exact store/session, product quantities, discounts, fees and fulfillment before any future cart adapter or checkout authorization.
6. Add whole-household export/retention and backup recovery before the 300 KB document cap becomes operationally relevant.

## Close evidence
- 39/39 native tests; TypeScript; ESLint; scoped secret-pattern scan: pass.
- Production build, built-server smoke and 16-test localhost security tier: pass.
- Browser: survey persistence, settings/import, groceries/pantry/export, selector isolation/revocation, scaled servings, blocked replacement, move/version and archived recipes: pass.
- Review fixes are committed separately; real cloud/SES/retailer behavior remains unverified.
- Existing dependency audit: 25 affected production package entries, including 2 critical; approval is required before downloading updated packages. This checkbox remains open honestly.
- Deployment, pushes, shared writes, messages, live schedules and purchases remain outside local construction authorization.
