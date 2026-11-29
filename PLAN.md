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
- No meal storage, auth, tests, or test gate existed. Baseline tsc and lint pass.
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
- [ ] 9. Settings and recipe review: `import.test.mjs` plus browser smoke prove safe draft import and validated publication.
- [ ] 10. Sharing and reminders: `notifications.test.mjs` proves scoped links, deduplication, and obsolete-notice cancellation.
- [ ] 11. Edge cases, security, and release audit: all tiers pass; blocked external checks are documented honestly.

## Production next steps
Populate at close after verification. Deployment is a separate, explicit approval
under the project guidance and the requested mini workflow; commits stay local.
