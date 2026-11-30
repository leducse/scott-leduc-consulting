# Household meal planner
Mode: autonomous   Depth: M   Project: productionization   Branch: meal-survey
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
- At inception no meal storage, auth, tests or test gate existed; the feature now passes 64 tests and build.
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
- [x] 11. Edge cases, security, and release audit: 41-test gate, production build, localhost security/smoke, desktop/mobile browser checks, and full/production dependency audits pass after the approved updates (see docs/meals/DEPENDENCY_AUDIT.md).

## Production next steps
1. Keep the gate, production build, localhost security/smoke and full dependency audit as prerequisites for future releases; dependency remediation is complete in this private checkout.
2. Complete real member provisioning/first-password setup and a cloud save/reload; review household settings. The private branch, generated access secret, least-privilege role and retained DynamoDB table are provisioned. Add identity/abuse controls before broader exposure.
3. Verify SES sender/recipient permissions and enable delivery only after approved live checks. Provision a worker/scheduler and receipt reconciliation; no live schedule exists.
4. Confirm household restrictions, count, servings, budget, dinner time, leftover/storage and notification policies through the app. Review count-based scaling and equipment capacity.
5. Verify retailer accounts, exact store/session, product quantities, discounts, fees and fulfillment before any future cart adapter or checkout authorization.
6. Add whole-household export/retention and backup recovery before the 300 KB document cap becomes operationally relevant.

## Close evidence
- 64/64 native tests; TypeScript; ESLint; scoped secret-pattern scan: pass.
- Production build, built-server smoke and 39-test localhost security tier: pass.
- Browser: survey persistence, settings/import, groceries/pantry/export, selector isolation/revocation, scaled servings, blocked replacement, move/version and archived recipes: pass.
- Review fixes are committed separately; hosted readiness verifies real secret/table access. Real SES/retailer behavior remains unverified.
- Dependency remediation: Next.js/eslint-config-next 16.4.6, updated existing AWS v3 packages and compatible transitives; full and production npm audits both exit 0 with zero vulnerabilities. The approved two-line reconnect callback fix passes the updated hooks lint rule. All local verification was rerun with the private installation.
- The local construction milestone made no remote changes. The subsequent deployment authorization and evidence are recorded below; real messages, schedules and purchases remain out of scope.

## Hosted delivery (authorized 2026-11-29)
User requested continuing development and deployment as needed. This authorizes the
new isolated meal deployment, required resource provisioning and publishing its feature
branch. It does not authorize purchases, routine messages or unrelated portfolio edits.
Estimated incremental cost: $2–$6/month at household traffic, excluding unusual usage.

- [x] 12. Hosted configuration: tests prove runtime secret loading, caching, fail-closed errors and safe metadata generation without plaintext secrets in build output.
- [x] 13. Isolated infrastructure: validate a retained/encrypted/PITR DynamoDB table, generated secret, rotated KMS key and least-privilege branch compute role; inspect the change set before execution.
- [x] 14. Build and hosting isolation: Node 24 Amplify build, dedicated branch, meal-only host routing, public readiness check without household disclosure.
- [x] 15. Deploy and observe: publish validated feature branch, provision the reviewed stack, deploy Amplify, wait for terminal build status and inspect real anonymous/readiness behavior.
- [x] 16. Domain and handoff: route meals.decision-layer.com only after real hosted verification; preserve existing domain mappings and production main; record live URL and owner onboarding.

Acceptance: HTTPS meal login loads; no anonymous household access; runtime secret is
not in environment build artifacts; dedicated-role access to its table/secret works;
main production and the original local checkout remain unchanged. Cloud account messages,
retailer checkout and actual household selections remain user-driven.

Hosted close: Amplify jobs 2 and 3 succeeded at fc9db66. The custom-domain origin
release passes HTTPS login, readiness 200, anonymous state 401, unrelated routes 404
and root redirect 307. Desktop/mobile login layouts pass. Domain root/www still map
to unchanged main production; source checkout baselines match. Owner sign-in,
cloud save/reload and household review are the next user-driven steps.

## Persistent member sign-in (2026-11-30)
Scott requested a username/password account for Amy and explicitly chose meal-selection
access only. Continue productionization with the mini workflows and existing deploy
permission. The owner key remains valid; do not change household meals/preferences.
Use Cognito Lite for managed passwords and throttling, with self-signup disabled,
no MFA requirement and no email/SMS sends. New credentials are entered only in the app.
Amy uses the stable kitchen URL and can remember this device for 30 days. Owner creation
uses a temporary password; Amy must choose her own password on first sign-in.

- [x] 17. Persistent restricted membership: claims bind to the current member identity/version; survive week changes but fail after disable/reset; member commands/projection remain selection-only.
- [x] 18. Managed credentials: injected Cognito adapter proves suppressed provisioning, password challenges, subject binding and safe errors without network calls.
- [x] 19. Member HTTP flow: owner-only create/reset/disable, CAS, CSRF/origin, password sign-in and remembered sessions; preserve existing owner/invite access. Persist revocation/setup intent before provider writes; recover interrupted creation and reject stale reset completion.
- [x] 20. Usable sign-in and membership controls: browser verifies first-password setup, remembered login, restricted navigation and owner management at desktop/mobile sizes.
- [x] 21. Hosted identity: retained admin-only Cognito pool/client, exact-pool IAM and allowlisted non-secret runtime metadata; reviewed change set preserves existing resources.
- [x] 22. Final verification and release: gate/build/security/audits, read-only review, deployed login/readiness/isolation checks, updated onboarding and limitations.

Security guidance: OWASP Authentication Cheat Sheet and Cognito API documentation.
Specialist security scanners remain unavailable; do not claim their checks ran.
Cognito Lite has a shared 10,000-MAU monthly free tier; two household users are normally
within it. If already exhausted, base MAU charges are cents at this scale. Existing
hosting cost estimate remains $2–$6/month, with actual usage/builds billed separately.

Member release close: Amplify job 4 at 580f03e succeeded. The live custom domain
passes login 200, readiness 200, anonymous state 401, unrelated routes 404 and root
redirect 307. New member/owner login modes and remembered-device control pass desktop
and mobile checks. Real account provisioning/password replacement remains user-driven;
no real accounts, household changes or messages were created by automated verification.
