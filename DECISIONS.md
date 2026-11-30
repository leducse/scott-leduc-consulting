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

## D-6: Dedicated private meal branch and retained state (2026-11-29)
- Context: the user authorized deployment; the main website and unrelated local portfolio edits must remain intact.
- Choice: reuse the existing Amplify app with a manually released meal-survey branch and a dedicated compute role. Retain the encrypted, deletion-protected DynamoDB table with PITR, generated Secrets Manager access key and rotated KMS key. Restrict the role to the household partition and exact secret/key, with branch/account trust conditions.
- Cost: estimated incremental household use is $2–$6/month, including the KMS key and secret; this is not a billing cap.
- Revisit if: multiple households, public onboarding or sustained traffic require a separate service and stronger abuse controls.

## D-7: Resolve access keys at runtime and isolate hosted routes (2026-11-29)
- Context: Amplify build environment variables do not safely provide runtime secrets, and the reused repository contains unrelated APIs.
- Choice: generate only allowlisted non-secret metadata during build; the server resolves its own generated owner key using the branch compute role. Derive a separate signing key and cache access for five minutes. Hosted routing allows only meals, required framework assets and a data-free readiness endpoint. Match dotted paths as well.
- Validation: offline secret/configuration and infrastructure tests, actual hosted readiness, anonymous access and unrelated-route checks are required. Never retrieve the owner key into development tools or chat.
- Revisit if: identity integration replaces the private household owner key.

## D-8: Treat the repository buildspec as the release authority (2026-11-29)
- Context: the first Amplify job reported success but used the existing amplify.yml instead of the branch BuildSpec, skipping metadata generation and leaving readiness unavailable.
- Choice: align amplify.yml with the infrastructure BuildSpec: Node 24, install without lifecycle scripts, metadata generation, the full gate, production audit and webpack build. A regression test requires metadata preparation before compilation. Verify real runtime behavior after every deployment.
- Tradeoff: the patched Next.js 16 version is newer than Amplify's documented feature matrix. Keep deployment isolated and require actual routing/readiness checks before custom-domain cutover.
- Revisit if: Amplify runtime behavior fails or the repository build and infrastructure specifications diverge.

## D-9: Managed, selection-only account for Amy (2026-11-30)
- Context: Scott wants a familiar username/password login and selected meal-selection access only. The existing link expires with the week and the owner key is inconvenient to share.
- Choice: Cognito Lite manages credentials, first-login password replacement and throttling. Disable self-signup and automatic messages; allow an owner to create/reset Amy's temporary password inside the kitchen. A permanent app membership binds the provider subject and revocation version, with selection-only permissions and personal preferences. Remembered cookies last up to 30 days; removing/resetting membership invalidates them.
- Tradeoff: passwords add a managed service and first-login setup. No MFA is required for this private household use. Owner-key recovery and existing scoped links remain available. Passwords are never stored in household JSON or logs.
- Cost: Cognito Lite's shared 10,000-MAU monthly free tier normally covers two users; no paid add-ons, SMS or email delivery are enabled.
- Revisit if: more households or account recovery needs justify a broader identity flow.
- Sources: https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminCreateUser.html ; https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html ; https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html ; https://aws.amazon.com/cognito/pricing/

## D-10: Serialize credential setup and fail closed on partial completion (2026-11-30)
- Context: provider writes and household CAS saves are separate operations. Review reproduced stale sessions after a failed reset save, orphaned usernames after interrupted creation and overlapping reset completion.
- Choice: persist a disabled versioned setup intent before provider writes. A five-minute lease rejects overlapping credential operations and is preserved by removal. Matching successful completion clears the lease; uncertain failures stay disabled until owner retry after expiry. A retry can recover the reserved provider username and force a fresh temporary password. Merge unrelated meal changes; never override a newer membership version.
- Timing assumption: the lease exceeds the bounded provider path (8 seconds per request, at most three calls for interrupted-create recovery). Check the abort signal after signing so a delayed signer cannot initiate a request after its deadline.
- Validation: tests cover revocation during provider calls, provider uncertainty, CAS failure, interrupted creation, overlapping reset rejection, lease recovery, concurrent meal updates and removal.
