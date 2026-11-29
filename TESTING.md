# Testing
Last audited: 2026-11-29

## How to run
- Gate: `bash scripts/gate.sh` (native Node tests, TypeScript, ESLint, scoped secret patterns).
- Build: `npm run build` (close / UI verification).
- No new packages, network calls or AWS calls in the gate. Node 26 executes TypeScript.

## Inventory
| Layer | Location | Covers | Tests |
|---|---|---|---|
| Unit / abuse cases | tests/meals/recipe.test.mjs | Recipe validation, Unicode exclusions, unsafe URLs, image permissions | 3 |

## Security checks and gaps
Next data-security guidance and OWASP REST Security Cheat Sheet guide authorization,
input caps, generic errors and keeping server data out of client responses (DECISIONS.md).
ESLint and meal-source secret-pattern checks run in the gate. ARCC, builder-security,
gitleaks, specialized SAST and property-testing packages are unavailable. Deterministic
invariant loops will cover date/quantity math without installing a second runner.
Dependency audit, localhost DAST, integration and browser smoke are pending later slices.
No pipeline configuration is changed; CI should run the gate then pre-PR and post-build smoke.

## Browser evidence (2026-11-29)
- Playwright localhost: owner login; 8 options; choose, reject, refill; reload preserves the accepted meal; recipe source expands.
- Mobile 390 x 844: no horizontal overflow; keyboard-native recipe details and labeled controls.
- Only observed console error: expected 401 before sign-in. No application exceptions.
- Plan/shopping browser checks: finalize 3 dinners; add 200 g confirmed chicken; save 500 g package size; move item to Safeway; export text; mark a meal skipped.
- Settings/import browser checks: later Monday, 4-dinner count and budget, pasted JSON-LD, unresolved quantities/time, disabled publication before review, then completed fields and verified publication.
- Sharing browser checks: isolated selector session, no shopping navigation, fragment removed after POST exchange, revoked session rejected. No emails or live schedules created.
