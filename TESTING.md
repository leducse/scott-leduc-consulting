# Testing
Last audited: 2026-11-29
Scope: the private household meal feature; existing portfolio behavior receives type/lint/build coverage only.

## Commands and actual results
| Tier | Command | Latest result |
|---|---|---|
| Gate | `bash scripts/gate.sh` | PASS: 41 tests, TypeScript, ESLint, scoped secret patterns; about 4 seconds |
| Build | `npm run build -- --webpack` | PASS: production compilation, page generation and meal routes |
| Local security | `bash scripts/security.sh` | PASS: 16 boundary tests, scoped secret patterns, built-server smoke / HTTP abuse checks |
| Smoke | `bash scripts/smoke.sh` | PASS via local security: starts a built server with a temporary store and synthetic credentials |
| Read-only smoke | `bash scripts/smoke.sh http://127.0.0.1:3107` | Available; rejects non-loopback targets; checks page and unauthorized API only |
| Dependencies | `npm audit --omit=dev --json` | FAIL: 25 affected package entries, 2 critical / 23 high; see DEPENDENCY_AUDIT.md |

The smoke process disables sends and the scheduler, injects a random session secret,
uses an isolated temporary household and removes only that temporary directory on exit.
Tests do not call AWS, retail accounts, email services or any external application.
No package or test tool was installed. `node_modules` is still a read-only reuse symlink
into the separate portfolio checkout; remediation must detach it before installation.
Node 26.7.0 runs the TypeScript source through native type stripping.
Webpack is used because the local package symlink is outside the isolated project root.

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
| http.test.mjs: integration / abuse | Native Request/Response, owner and selector sessions, projections, revocation, streamed caps, malformed commands, safe errors | 4 |
| import.test.mjs: parser / abuse | Review-draft uncertainty, JSON-LD errors, host restriction, redirect escape, oversize, transport failure | 3 |
| notifications.test.mjs: regression / resiliency | Current version notices, move/skip cancellation, single claims, uncertain sends, done/snooze, reviewed retries | 5 |
| Total | All tests observed red before implementation or regression fix | 41 |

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
- No real messages, schedules, carts, orders or cloud writes were performed.

## Security inventory
| Check | Tool / approach | Status |
|---|---|---|
| Type/static baseline | TypeScript + existing ESLint config | PASS; specialized security rules are not installed |
| Secret patterns | scripts/meal-secret-scan.mjs | PASS; scans known meal source/tests only, never credential-bearing files |
| Abuse / local DAST | Native tests + real localhost requests in built smoke | PASS for the implemented trust boundaries |
| Dependency audit | npm audit, production dependencies | BLOCKED release; remediation approval pending |
| ARCC / builder-security / gitleaks / specialized SAST / ZAP | Not installed/available | NOT RUN; never represented as passing |

Guidance: docs/SECURITY.md, Next data-security guidance, OWASP REST Security Cheat Sheet,
and DynamoDB conditional PutItem documentation (links in DECISIONS.md).

## Ranked remaining gaps
1. Critical existing dependency findings: approve updates and a private installation, then rerun every tier. Do not expose this version to the internet.
2. Real DynamoDB and SES: fakes validate request shape and failure behavior, not account permissions, credential resolution, sender verification or live receipt reconciliation. Use a separately approved non-production integration check.
3. Hosted access: bootstrap key/session logic is implemented; distributed abuse prevention, real identity onboarding and edge security need production setup.
4. Delivery operations: uncertain sends have an explicit review UI; stuck claimed sends need operator investigation, with no automatic claim reset.
5. Food/retail review: allergy notes require human screening; count-based instruction scaling, equipment capacity, food storage, product labels, store/session, price, discount and fulfillment remain household review duties.
6. Retention: the household document is capped at 300 KB; a full export/archive workflow is a production follow-up. No deletion of household data was implemented.

## Pipeline mapping
Pipeline configuration is unchanged. A future pipeline should run gate in its build
job; build + local security + dependency audit before release; read-only smoke after
an explicitly authorized deployment. External probing and real sends are outside this local run.
