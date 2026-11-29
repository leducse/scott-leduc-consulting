# Decisions

## D-1: Simple survey, deterministic decisions (2026-11-29)
- Context: Scott reversed the swipe design and requested execution.
- Options: swipe UI, simple survey; model-led or code-led selection.
- Choice: Choose / Not this week controls, separate explicit ratings, validated code for all hard rules.
- Revisit if: household feedback identifies a specific task requiring a model.

## D-2: Existing Next app and AWS packages (2026-11-29)
- Context: reuse Decision Layer; avoid unapproved dependencies and deployment changes.
- Options: separate service or route handlers in the existing app.
- Choice: Next route handlers, Node built-in tests, existing SigV4 libraries for DynamoDB;
  a conditional household document keeps small-household updates atomic. File store is local only.
- Revisit if: document size approaches 300 KB or multiple households are required.

## D-3: Reviewable local delivery and explicit production setup (2026-11-29)
- Context: source checkout contains unrelated edits; live grocery and message integrations need account setup.
- Choice: isolated clone/feature branch. Build and test real adapters against injected fakes,
  fail closed when production settings are absent, document exact deployment prerequisites.
- Revisit if: user authorizes deployment and provides household settings through the private app.

## Security guidance
Use docs/SECURITY.md, Next.js data-security guidance and OWASP REST Security Cheat Sheet:
authorize every request, allowlist commands, limit bodies, generic errors, keep secrets server-side.
ARCC, builder-security, gitleaks, and specialized SAST are unavailable; do not claim those checks ran.
https://nextjs.org/docs/app/guides/data-security
https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_PutItem.html

## D-4: Product identity is narrower than main protein (2026-11-29)
- Context: a catalog regression exposed salmon/cod and ground pork/chop aggregation.
- Choice: recipe protein controls variety; ingredient identities distinguish actual products, cuts and preparation forms. No generic protein substitutions in groceries.
- Revisit if: a reviewed product-specific conversion/substitution table is introduced.

## D-5: Private dependency remediation within existing major versions (2026-11-29)
- Context: the original dependency audit reported 25 affected production package entries, including two critical, and the source checkout contains unrelated user work.
- Choice: detach only the isolated node_modules symlink; update Next.js and its ESLint config together to 16.4.6, existing AWS v3 families and compatible affected transitives. Keep the original checkout unchanged and disable package lifecycle scripts for installation.
- Validation: full and production npm audits report zero vulnerabilities; all local test/build/security/browser tiers pass. The updated hooks lint rule required the approved two-line named reconnect callback.
- Revisit if: a future advisory needs a major upgrade or a package API change breaks an existing boundary.
