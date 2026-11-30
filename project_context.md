# Household meal planner project context
Updated: 2026-11-30
Mode: productionization of an isolated private household beta.

## Purpose and current status
A simple private survey lets Scott and Amy choose dinners, finalize a varied week,
shop from measured requirements, and record what was cooked or skipped.
The meal implementation and dependency remediation pass the 64-test gate, production
build, localhost security/smoke, desktop/mobile browser checks and full/production audits
(zero vulnerabilities). The user authorized isolated AWS hosting on November 29; the
meal-survey branch is published and decision-layer-meals resources are provisioned.
Live: https://meals.decision-layer.com/apps/meals. The current Amplify job 4 at 580f03e
passes HTTPS, readiness, anonymous authorization and route isolation, plus mobile/desktop
login checks. See docs/meals/DEPLOYMENT.md for access setup and rollback evidence.
Amy now has an owner-managed, selection-only username/password implementation. Cognito
Lite resources are provisioned; the member-account release is tracked in DEPLOYMENT.md.
Scott retains owner-key access. Live member/owner login modes render correctly at
desktop/mobile sizes. Automated tests have not created real household accounts; the
owner and Amy complete first real provisioning/password replacement inside the app.
No actual email, live schedule, cart or purchase has been performed.

This isolated clone is on `meal-survey`, based at `4c09470`. The separate checkout
at `/Users/scottleduc/Projects/consulting-website` contains unrelated portfolio work
and remains untouched. The former node_modules symlink was detached before installing
private packages in this checkout; original manifest hashes and working-tree status match
the pre-install baseline.
The pre-existing untracked HANDOFF.md is retained unchanged as historical context.

## Run and verify
- Development: `node scripts/meals-dev.mjs`.
- Production compilation: `npm run build -- --webpack`.
- Local built preview: `node scripts/meals-dev.mjs --built`.
- Open `http://127.0.0.1:3107/apps/meals`.
- Preview-only synthetic owner key: `local-demo-kitchen-access-for-preview-only`.
- This launcher binds loopback, generates a new session-signing secret per process,
  disables sends/scheduler, and persists data in ignored `.meal-data/kitchen` by default.
- `MEALS_PORT` and `MEALS_DATA_DIR` customize the local port/data directory.
- `bash scripts/gate.sh`; `bash scripts/security.sh`; `bash scripts/smoke.sh`.
- `npm audit --omit=dev --json` and `npm audit --json` both pass with zero vulnerabilities; see docs/meals/DEPENDENCY_AUDIT.md.
- Current private installation: Next.js/eslint-config-next 16.4.6; SES and credential-providers 3.1179.0; credential-provider-node 3.972.99. No new top-level dependencies were added.
- After a future Next.js update, regenerate types from a fresh ignored .next directory to avoid stale internal-type imports.

## Architecture and key logic map
| Boundary | File / responsibility |
|---|---|
| App entry | app/apps/meals/page.tsx: noindex, no-referrer, standalone kitchen |
| Routing | proxy.ts restricts configured meal hosting to meals/assets; SiteShell.tsx bypasses portfolio chrome |
| Client | components/meals/MealApp.tsx: session, survey, saved commands; PlanViews.tsx: plans, groceries, pantry, history |
| Settings / sharing | SettingsPanel.tsx: reviewed imports and catalog revisions; SharingPanel.tsx: scoped links and delivery reconciliation |
| API entry | app/api/meals/[[...path]]/route.ts -> lib/meals/runtime.ts -> http.ts |
| Recipe contract | lib/meals/recipe.ts validates unknown input; catalog.ts has 12 source-linked household adaptations; types.ts defines records |
| Planner | planner.ts: NY weeks, canonical repeats, vetoes, ranking, complete protein arrangement |
| Groceries / prep | groceries.ts: compatible product identities/units/forms, usable stock allocation, packages, scaled recipe view and NY deadlines |
| Commands | state.ts: roles, revisions, finalization, immutable snapshots, inventory, outcome history, replacements and moves |
| Access | auth.ts: separate session/invite/password-challenge kinds, expiry, membership generations, CSRF/origin |
| Managed member | identity.ts: Cognito password/challenge/GetUser binding; membership.ts: disabled intent, CAS and credential-operation lease |
| Account UI | KitchenLogin.tsx: member/owner modes and first password; MemberPanel.tsx: owner create/reset/remove in Sharing |
| Persistence | store.ts: atomic files/CAS and conditional DynamoDB; aws.ts: bounded SigV4 transport |
| Hosted access | hosted.ts: runtime secret cache and metadata allowlist; runtime.ts: server initialization; infra/meals.json: retained AWS resources |
| Outbound | notifications.ts: current notices, claims, duplicate suppression, uncertain outcomes; email.ts: bounded SES, one attempt |
| Verification | tests/meals, scripts/gate.sh, scripts/security.sh, scripts/meals-smoke.mjs, TESTING.md |

## Data flow and trust boundaries
Browser commands carry a session cookie, CSRF value and expected household revision.
The API authenticates, authorizes, validates, applies a pure state transition, then
conditionally saves the whole household. Concurrent changes return 409 for reload.
Selectors and Amy's persistent member account receive only selection-relevant state, never
pantry, history, account records or allergy notes. Every member session is checked against
the current provider subject, enabled flag and revocation version, independent of week.

Recipes have canonical IDs and increasing revisions. Finalized slots hold independent
recipe snapshots. Groceries and cooking use the same snapshot and serving multiplier.
Recipe protein controls menu variety; ingredient IDs distinguish the actual product,
cut and form (e.g. salmon versus cod, ground pork versus chops).
Unconfirmed or expired stock never offsets demand. Cooking without confirmed usage
marks affected stock uncertain; measured receipts/leftovers are separate pantry entries.

Finalization records planned outcomes, not cooked history. Later weeks archive frozen
slots and preserve unresolved history. Resolving prior cooking makes matching unreconciled stock uncertain. Owners can resolve past outcomes or replace a
remaining dinner after other outcomes exist. Moving/replacing increments plan version.
New York Monday–Sunday repeat rules and adjacent protein variety remain enforced.

Link creation returns an expiring, revocable week-scoped invite. Only POST exchanges
it for a session. The browser removes the fragment; GET/link previews never select or
consume anything. Owner/shopping permissions stay separate from selector access.

Imports fetch only explicit public source hosts with bounded, revalidated redirects,
time and size caps, or accept pasted JSON-LD. Imported amounts, dinner timing, protein
and prep remain review fields. No imported HTML executes, and no imported photo is reused.

A reminder worker derives current tasks, suppresses obsolete versions, atomically claims
a message, and records sent/uncertain. An uncertain send is not retried until an owner
checks delivery and explicitly allows it. Stuck claimed records need operator review.
Snoozes have distinct deadline keys. The local launcher cannot send messages.

Member create/reset persists a disabled versioned intent before provider writes. A
five-minute lease serializes credential changes and survives removal/uncertain failures.
Only matching completion re-enables access; retries after lease expiry can recover an
interrupted provider username. Passwords/tokens stay out of household records and logs.
A separate three-minute signed password challenge cannot authorize household reads.
Remembered member cookies last 30 days and are invalidated by membership reset/removal.

## Configuration and external dependencies
Names only; never store or print real values in the repository.
- Hosted metadata: MEALS_ORIGIN (HTTPS), MEALS_TABLE, MEALS_AUTH_SECRET_ID (ARN),
  MEALS_AWS_REGION and optional MEALS_HOUSEHOLD_ID. scripts/meals-build-config.mjs
  writes only these non-secret values. The server retrieves its own generated access key
  through the dedicated compute role and derives the session key; plaintext is never built in.
- Hosted member metadata: MEALS_USER_POOL_ID and MEALS_USER_POOL_CLIENT_ID (both
  non-secret). Only the exact retained member pool grants AdminCreateUser/AdminGetUser/
  AdminSetUserPassword to the branch role. Self-signup and automatic messages are disabled.
- Hosted data uses string partition key `id`; the role is scoped to `household`. GetItem is
  strongly consistent; PutItem is conditional. Access refreshes every five minutes.
- Local data only: MEALS_LOCAL_ONLY=1 with a loopback origin; optional MEALS_DATA_DIR.
- Outbound opt-in: MEALS_SEND_ENABLED=1, SES_FROM_EMAIL, MEALS_TO_EMAIL.
- Worker authentication: MEALS_SCHEDULER_KEY (32+ characters); POST /api/meals/reminders
  with a Bearer header. No real scheduler was created or tested.
- Source import hosts: www.budgetbytes.com, www.canada.ca, www.myplate.gov. Other
  sources can be entered manually; public HTTPS/source URLs do not imply image permission.
- Retailers are store links and store-grouped text export only. Real stores, accounts,
  availability, packages, discounts, fees, fulfillment and checkout require verification.

## Decisions and implementation patterns
DECISIONS.md is the durable decision record; PLAN.md tracks gated slices.
Code makes exact eligibility, quantity, date and authorization decisions; no meal LLM
is needed. Node's installed native runner avoids a second test dependency.
Dependency injection keeps external service tests offline. Atomic compare-and-swap,
immutable recipe snapshots and explicit uncertainty prevent silent success claims.

## Known limitations and next iterations
- Keep dependency audits and the existing gate/build/security tiers green before future releases. The present private install passes both full and production audits.
- Allergy text is a manual review note, not an automated allergen checker. Hard mushroom
  exclusions are enforced independently. Review labels and cross-contact separately.
- Metric instruction quantities, including fractions and mixed numbers, scale; count-based prose and equipment/time estimates
  still require review when changing servings. No nutritional or price guarantees.
- Household settings begin at five dinners/two servings/18:30 Eastern and remain editable.
  Budget is a note until actual prices/fees are known. Notification delivery timing is
  recipe-derived; routine planning/reminder policies need real household setup.
- Household JSON is capped at 300 KB; build a full export/retention/archive workflow before
  long-term use. Local crash locks fail closed and require operator recovery.
- The dedicated cloud role and retained table are provisioned; live evidence is recorded in
  DEPLOYMENT.md. Broader identity onboarding/distributed abuse protection, restore drills
  and real delivery reconciliation remain follow-ups. Never treat fake tests as live proof.
- Next.js 16 is newer than Amplify's documented feature matrix; real routing/readiness
  checks are mandatory after releases. Keep deployment isolated from the main website.
- Photos intentionally use a labeled fallback. Grocery automation stops at export and
  store handoff; real cart/ordering support is a future separately authorized integration.

## Three explanations
Principal engineer: one bounded household aggregate provides an atomic concurrency and
idempotency boundary. Independent catalog, plan and invite versions separate recipe
immutability, schedule invalidation and access revocation. Conservative uncertainty
propagation protects purchase requirements and side-effect retries. A persisted disabled
credential intent and operation lease protect the separate provider-write/CAS boundary.

Undergraduate: the browser sends a command with the version it read. If someone else
saved first, the server asks it to reload. A finished plan contains copies of its recipes,
so later edits cannot change that week's groceries. Password setup temporarily disables
member access and enables it only after a matching successful save. Tests substitute
fake cloud clients.

Non-technical: pick dinners together, save the week, and shop from one list. The kitchen
remembers what actually happened and asks for review when an amount, restriction or
message result is uncertain. Amy can sign in and choose meals with her own preferences;
she cannot change owner settings or buy groceries.
