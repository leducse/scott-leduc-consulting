# Testing
Last audited: 2026-11-30
Scope: the private household meal feature; existing portfolio behavior receives type/lint/build coverage only.

## Commands and actual results
| Tier | Command | Latest result |
|---|---|---|
| Gate | `bash scripts/gate.sh` | PASS: 64 tests, TypeScript, ESLint, scoped secret patterns; about 4 seconds |
| Build | `npm run build -- --webpack` | PASS: production compilation, page generation and meal routes |
| Local security | `bash scripts/security.sh` | PASS: 39 boundary tests, scoped secret patterns, built-server smoke / HTTP abuse checks |
| Smoke | `bash scripts/smoke.sh` | PASS via local security: starts a built server with a temporary store and synthetic credentials |
| Read-only smoke | `bash scripts/smoke.sh http://127.0.0.1:3107` | Available; rejects non-loopback targets; checks page and unauthorized API only |
| Dependencies | `npm audit --omit=dev --json` and `npm audit --json` | PASS: zero vulnerabilities in production and full dependency trees; see DEPENDENCY_AUDIT.md |

The smoke process disables sends and the scheduler, injects a random session secret,
uses an isolated temporary household and removes only that temporary directory on exit.
Tests do not call AWS, retail accounts, email services or any external application.
The approved existing dependency-family updates were installed in a private node_modules
directory after detaching the reuse symlink. No test tool or new top-level dependency
was added. Package lifecycle scripts were disabled during installation.
Local Node 26.7.0 and hosted build Node 24.22.3 run TypeScript through native stripping.
Webpack remains the validated build mode. After the Next.js update, legacy generated
.next files were moved aside and route types regenerated to remove stale internal-type imports.

## Inventory
| Layer / file in tests/meals | Covers | Tests |
|---|---|---|
| recipe.test.mjs: unit / abuse | Unsupported protein, strict time limit, Unicode mushroom exclusions, unknown amounts, URLs, image permission, duplicate prep IDs | 4 |
| catalog.test.mjs: regression | 12 valid source-linked meals; distinct product/cut identities | 2 |
| planner.test.mjs: unit / invariant | Member veto, temporary rejection, NY prior-week identity, complete protein ordering, 800 calendar dates | 4 |
| groceries.test.mjs: unit / invariant | Confirmed usable stock, package coverage loops, DST, scaled cooking/preparation quantities, full fractions | 6 |
| state.test.mjs: unit / regression | Commands, immutable plan recipes, settings, ownership, CAS, consumption, archived outcomes, midweek replacement, historical stock uncertainty | 8 |
| auth.test.mjs: abuse | Signature, expiration, audience, kind, scope/revocation, origin, CSRF | 2 |
| store.test.mjs: local integration | Real temporary file persistence, competing writes, size/symlink boundaries, fake conditional DynamoDB | 3 |
| http.test.mjs: integration / abuse | Native Request/Response, owner/selector sessions, projections, revocation, caps, malformed commands, safe errors, storage readiness | 5 |
| import.test.mjs: parser / abuse | Review-draft uncertainty, JSON-LD errors, host restriction, redirect escape, oversize, transport failure | 3 |
| notifications.test.mjs: regression / resiliency | Current version notices, move/skip cancellation, single claims, uncertain sends, done/snooze, reviewed retries | 5 |
| hosted.test.mjs: unit / security | Runtime secret cache/failure, non-secret metadata, host isolation, pool/client region validation | 4 |
| infrastructure.test.mjs: configuration / security | Retained state, least-privilege trust, build preparation, admin-only retained identity | 4 |
| member-scope.test.mjs: authorization | Cross-week access, subject/version revocation, own preferences, selection-only projection/commands | 2 |
| identity.test.mjs: integration / resiliency | Suppressed creation, forced temporary reset, challenge/GetUser binding, sanitized errors, interrupted-create recovery | 4 |
| member-http.test.mjs: integration / security | Owner-only management, first password, remembered cookie, disabled/reset sessions, wrong subject, setup-kind separation, CAS/provider failure, operation ordering/lease recovery | 8 |
| Total | Behavioral regressions observed red; additional interleaving coverage | 64 |

These layers overlap: the same test may exercise both a boundary and a regression.
Deterministic generated loops cover date and quantity invariants; no property-test
package was installed. No formal performance budget or meal-feature LLM call exists,
so performance benchmarks and LLM evaluation are not applicable to this slice.

## Browser evidence
Playwright exercised the actual localhost Next application in isolated browser state.
Both development and production builds were checked, at 1360 x 1000 and 390 x 844.

- Owner login; source details; Choose, Not this week and Show other options; reload preserves accepted meals.
- Finalization; pantry measurement; package size; Safeway assignment; text-list export; skipped outcome.
- Configurable dinner count, servings, budget; later Monday; imported JSON-LD leaves quantities/time unresolved; publication after review.
- Separate selector browser context: restricted role, no shopping controls, fragment removed after POST exchange, revocation rejects the session.
- Four-serving plan displays 800 g ingredients and prep consistently; blocked task can be replaced after a skipped dinner; moving updates version; archived recipes remain visible.
- No horizontal document overflow. The only observed console error on the final built pass was expected 401 before sign-in; no application exceptions.
- Follow-up regressions also cover fractions/mixed quantities and conservative inventory when resolving old cooking.
- Upgrade verification on Next.js 16.4.6: explicit likes, choose/reject/refill/reload, three finalized dinners at four servings, scaled 800 g chicken, confirmed 400 g inventory, 500 g packages, persisted Safeway allocation, export, selector exchange/revocation and mobile layout all pass. A first grocery locator expected the individual recipe label; inspection showed the normalized combined row label and the corrected locator passed.
- The updated React hooks lint rule catches the original reconnect callback self-reference; the approved named-function fix passes without suppressing the rule.
- Local browser runs perform no real messages, schedules, carts or orders. Authorized cloud provisioning and read-only hosted checks are recorded in docs/meals/DEPLOYMENT.md.

## Member browser verification (2026-11-30)
The actual development and webpack production UI were exercised with the real HTTP
handler and a loopback-only, in-memory Cognito fixture (helpers/member-preview.mjs).
Separate owner/member browser contexts verified create, first-password confirmation,
30-day HttpOnly/SameSite cookie, preference/choice save and reload, restricted navigation,
stale owner revision, removal/reset, rejected old password and reset recovery. Switching
from an owner Sharing tab to member login clears the owner panel. Desktop 1360 x 1000
and mobile 390 x 844 have no horizontal overflow. No real accounts or household state
were created or changed by these tests. Real Cognito first-use remains an owner-driven
check after release; managed-service fakes are not live account proof.

Review reproduced reset/CAS and overlapping-reset holes; fixes persist disabled setup
state before provider calls and serialize credentials with a five-minute lease. Unknown
completion stays disabled until recovery after expiry. Tests exercise failures, retries,
concurrent preferences/removal and rejected overlapping resets. Read-only review cleared
confirmed blockers after the fixes.

## Hosted verification (authorized deployment)
Amplify jobs 2 and 3 succeeded at fc9db66. On the final custom domain:
HTTPS login 200, readiness 200 with only status:ready, anonymous state 401, contact
and dotted legacy artifact paths 404, root redirect 307. Playwright verified the
login at 390 x 844 and 1360 x 1000 with no overflow; only the expected anonymous 401
appears in the console. Real secret/table reads succeed; IAM simulation permits only
the intended household write scope. No authenticated cloud household was modified.
Existing main metadata, root/www mappings and original checkout baselines match.

The member release, Amplify job 4 at 580f03e, also succeeded on 2026-11-30. The six
custom-domain HTTPS checks still pass. Member login, remember control and owner fallback
render at both viewport sizes with no overflow; only the expected anonymous 401 is
logged. No real credentials were entered and no real account was provisioned by tests.

## Security inventory
| Check | Tool / approach | Status |
|---|---|---|
| Type/static baseline | TypeScript + existing ESLint config | PASS; specialized security rules are not installed |
| Secret patterns | scripts/meal-secret-scan.mjs | PASS; scans known meal source/tests only, never credential-bearing files |
| Abuse / local DAST | Native tests + real localhost requests in built smoke | PASS for the implemented trust boundaries |
| Dependency audit | npm audit, production and full trees | PASS: zero vulnerabilities after approved remediation |
| ARCC / builder-security / gitleaks / specialized SAST / ZAP | Not installed/available | NOT RUN; never represented as passing |

Guidance: docs/SECURITY.md, Next data-security guidance, OWASP REST Security Cheat Sheet,
and DynamoDB conditional PutItem documentation (links in DECISIONS.md).

## Ranked remaining gaps
1. Real member onboarding: managed account creation, first-password setup and reset must be exercised by the owner/Amy in the hosted app. Unit/integration/browser tests use injected identity. Hosted readiness covers real secret/table reads; IAM simulation confirms exact-pool account administration and denies another pool. Backup restore, SES sending and receipt reconciliation remain untested.
2. Hosted access: Amy has managed selection-only password sign-in and revocable remembered sessions; Scott retains owner-key access. Edge-wide abuse controls and broader identity/account recovery remain follow-ups for wider use. The five-minute credential lease assumes provider operations stay within documented local time bounds.
3. Delivery operations: uncertain sends have an explicit review UI; stuck claimed sends need operator investigation, with no automatic claim reset.
4. Food/retail review: allergy notes require human screening; count-based instruction scaling, equipment capacity, food storage, product labels, store/session, price, discount and fulfillment remain household review duties.
5. Retention: the household document is capped at 300 KB; a full export/archive workflow is a production follow-up. No deletion of household data was implemented.

## Pipeline mapping
The authorized meal branch pipeline now uses Node 24, install with lifecycle scripts
disabled, non-secret metadata generation, gate, production dependency audit and webpack
build. Local security/smoke remains a pre-release check. Read-only readiness and route
isolation are checked after deployment; branch autobuild is disabled. Existing main
production is preserved. See DEPLOYMENT.md for actual job outcomes.
