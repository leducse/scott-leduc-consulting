# Private meal hosting

Updated: 2026-11-29
Mode: isolated private beta. Existing production `main` is preserved.

## Target and scope
- AWS account: 441383083571; region: us-east-1.
- Existing Amplify app: d3jq7pom4n937u.
- Dedicated source/hosting branch: meal-survey.
- Stack: decision-layer-meals, defined in infra/meals.json.
- Verified default URL: https://meal-survey.d3jq7pom4n937u.amplifyapp.com/apps/meals.
- Live custom URL: https://meals.decision-layer.com/apps/meals; domain association
  AVAILABLE / UPDATE_COMPLETE, with verified HTTPS and final runtime checks.
- No legacy portfolio endpoints are intended to be available on the meal host.

## Cost and security decisions
Estimated incremental spend is $2–$6/month at household use. This includes a dedicated
KMS key (automatic encryption-key rotation), one generated Secrets Manager access key,
on-demand DynamoDB, small hosting/storage/log usage and occasional builds. It is not a
billing cap; builds, traffic, larger household documents or retention can increase cost.

The table has encryption, PITR, deletion protection and retain policies. The generated
owner key is encrypted by the rotated KMS key. Secret-value rotation is a deliberate
owner operation because it invalidates owner access and signed sessions; the app refreshes
its server-memory cache every five minutes. Secret values never enter build metadata.
The dedicated compute role has only exact table/secret/key access and app-prefixed logs.
Trust is scoped to the exact Amplify branch/account; DynamoDB access requires the
household partition key to be present and equal to household.

Specialized cfn-lint/cfn-guard/checkov tools are unavailable. Validation uses native
invariant tests, AWS validate-template, reviewed change sets, CloudFormation validation
events and read-only security review. CloudTrail event history is available; a dedicated
long-term trail/alert policy is a follow-up, not an implied verified control.

## Runtime and build
The branch build uses Node 24, npm ci with lifecycle scripts disabled, the local gate,
production dependency audit and a webpack production build. Only allowlisted non-secret
metadata (origin, table, region, household and secret ARN) is written into the build.
The running application resolves its generated access key using the compute role; it
never returns or logs the key. Its signing key is derived with a separate context.

The documented Amplify feature matrix lists Next.js through version 15. This project
uses patched Next.js 16.4.6; a successful hosted build and real readiness/route checks
are required before calling the branch usable. Local compilation is insufficient.

## Owner onboarding
Open the [dedicated access secret](https://us-east-1.console.aws.amazon.com/secretsmanager/secret?name=AccessSecret-1KHfCHsGoZ7u-kQLqXb&region=us-east-1)
in the AWS Secrets Manager console using the owner's AWS login. Choose Retrieve secret
value and copy only its JSON ownerKey directly in the console
and enter that value into the kitchen's Owner access key field. Do not put it into chat,
source, shell arguments or a deployment file. Review household settings and recipes
before finalizing the first real week. Create Amy's scoped link from Sharing.

Email/scheduler delivery remains disabled and the meal role has no SES sending grant.
No retailer cart or purchase integration is enabled.

## Deployment record
- CloudFormation decision-layer-meals: CREATE_COMPLETE, then UPDATE_COMPLETE for the
  custom origin. The reviewed update modified only branch environment variables, with
  no replacements. Native validation reported no validation errors.
- Table: decision-layer-meals-Household-1Y0C0UW5BJHL0; active, encrypted, deletion
  protected, PITR enabled. No real household selections have been written by this run.
- Amplify job 1 at 04a21c5 reported success but failed readiness: the repository
  amplify.yml took precedence and skipped runtime metadata. No custom-domain cutover
  occurred on that result.
- Commit fc9db66 fixes buildspec precedence. Job 2 succeeded on Node 24.22.3 with
  48 passing tests, TypeScript/lint/scoped secret checks, zero production audit findings
  and a webpack build. Real branch checks passed: login 200, readiness 200, anonymous
  state 401, unrelated contact and dotted artifact API paths 404, root redirect 307.
- Amplify job 3 at fc9db66 succeeded with the custom origin. The same six HTTP
  checks pass on meals.decision-layer.com with TLS verification enabled. Both desktop
  and mobile login layouts pass there. The sole browser console error is the expected
  anonymous 401; no application exception was observed.
- Readiness proves runtime secret resolution and a real strongly consistent table read;
  it returns only status and performs no write. IAM simulation permits household
  GetItem/PutItem and denies another household. Authenticated cloud save/reload remains
  part of first owner onboarding; local synthetic tests cover that flow.
- Hosted browser: 390 x 844 and 1360 x 1000 login layouts pass with no horizontal
  overflow. Console contains only the expected anonymous 401 before sign-in. A first
  locator used Sign in; inspection confirmed the actual button is Open kitchen.
- Source branch is published; existing main production metadata and original
  checkout manifest/status baselines are unchanged. Domain root/www mappings still
  target main; HTTPS www responds 200 and the apex retains its 302. Only meals maps
  to meal-survey. The meals CNAME targets the existing Amplify CloudFront distribution.
- PublicOrigin is https://meals.decision-layer.com. Use the custom URL for sign-in
  and shared links; the default branch hostname is a diagnostic address. Autobuild is
  disabled: push validated code, then manually release the branch and repeat checks.
  Documentation-only commits after fc9db66 do not require another runtime release.

## Verification and rollback
- GET /apps/meals: login page, no household state in HTML.
- GET /api/meals: 401 without a session.
- GET /api/meals/health: 200 {status:ready} only after secret/storage access succeeds.
- GET /api/contact and /api/apps/virtual-data-scientist/artifacts/a.json: 404.
- Verify existing main branch and its custom-domain mappings remain unchanged.
- Verify anonymous custom-domain requests and HTTPS before handing off that URL.

Rollback means stopping or reverting the dedicated branch deployment. Do not delete
retained household data, the access secret or KMS key as a routine rollback. The main
website is not part of this deployment. Future stack changes must review a change set
before execution and preserve existing domain mappings.

## Sources
- https://docs.aws.amazon.com/amplify/latest/userguide/ssr-environment-variables.html
- https://docs.aws.amazon.com/amplify/latest/userguide/amplify-SSR-compute-role.html
- https://docs.aws.amazon.com/amplify/latest/userguide/cross-service-confused-deputy-prevention.html
- https://docs.aws.amazon.com/amplify/latest/userguide/ssr-amplify-support.html
- https://aws.amazon.com/amplify/pricing/
- https://aws.amazon.com/dynamodb/pricing/
- https://aws.amazon.com/secrets-manager/pricing/
