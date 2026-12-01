# Decision Layer resume page

Updated December 1, 2026. Mode: portfolio. This delivery updates `/resume` and
publishes the approved existing PDF and text download. The broader November 22
website redesign remains uncommitted in the canonical checkout and is outside
this delivery.

## Goal and acceptance

- Continuous web resume: introduction/actions, profile, experience, independent
  projects, expertise, education/certifications. Keep the approved wording.
- Desktop section navigation; mobile single-column layout with no overflow.
- Prominent native PDF download; secondary print and text-download actions.
- Downloaded PDF must match the approved file byte for byte:
  `ca63eae448d8443a1dca2e0ed8fbdedb2dea561c9a24569158cc813201edf0f2`.
- All professional roles remain visible. Project scope labels remain explicit.
- Project destinations must exist. Hosted workbench, existing RecallGraph case
  study and contact for the local research project replace unpublished links.
- Verify production build, TypeScript, scoped lint, browser navigation/download,
  mobile layout, print output, and live page/file after publishing.

## Architecture and logic

`content/profile.json` feeds the server-rendered `app/resume/page.tsx`.
`components/resume/ResumeActions.tsx` provides native download links and the print
button. `app/resume/resume.module.css` scopes all layout and print rules to this
route. Existing site chrome and other routes are retained.
The existing navigation switches to its mobile menu below 1024px; its old 768px
breakpoint overflowed on tablets. The footer adds a Resume discovery link.

The approved PDF and Markdown are copied unchanged into `public/`.
`scripts/build_resume.py` is retained for future intentional regeneration from
the profile; this change does not regenerate the approved PDF. Lucide icons,
Next.js, React and existing fonts are used without new dependencies.

## Delivery and validation

Implementation is isolated in `/Users/scottleduc/Projects/.worktrees/decision-layer-resume`
on `feat/resume-page-download`, based on `origin/main` at `4c09470`.
The original checkout's unrelated edits and deleted app routes are preserved.
The existing Amplify GitHub integration deploys `main`; verify the actual
deployment and live content before calling publication complete.

Published December 1, 2026: source commit `6c329294ec214e794cf16398305b0463267fcae6`,
Amplify app `d3jq7pom4n937u`, main job `65`. Build, deploy and verify all succeeded.
The live `/resume` page has the new section order and native PDF/text actions;
both public downloads match the approved source bytes. Native browser download,
live print button, mobile layout, footer discovery and existing page smoke checks
passed. See `docs/resume/2026-12-01-verification.json`. Release metadata is recorded
in a documentation-only commit using Amplify Hosting's documented `[skip-cd]`
marker; the deployed application code remains the verified source commit above.

Commands: `npm run build`, `npx tsc --noEmit`, targeted `npx eslint` on changed
TypeScript, plus browser acceptance on the production server. Deployment needs
no new infrastructure; use the existing hosting pipeline authorized for this page.
Production build, TypeScript, scoped lint, release review, both dependency audits,
seven responsive widths from 320px to 1440px, native PDF/text download identity,
section navigation and two-page browser print inspection passed. Existing home,
portfolio, About, RecallGraph and contact paths were checked; no message was sent.

The inherited dependency audit required security updates before publishing.
Next.js and its ESLint config are pinned to 16.4.6, React/React DOM to 19.2.9;
compatible lockfile fixes remove the remaining inherited advisories. Both full
and production-only audits report zero vulnerabilities. No new direct dependency
was introduced. Source: the Next.js security advisories and 16.4.6 release notes.
See the [Next.js advisory](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2),
[16.4.6 release](https://github.com/vercel/next.js/releases/tag/v16.4.6) and
[Amplify build-skip documentation](https://docs.aws.amazon.com/amplify/latest/userguide/edit-build-settings.html).

## Decisions and next iterations

Experience precedes the skills inventory; AWS gets the strongest visual emphasis.
The web page flows continuously while print uses normal pagination. The formal
download stays the approved two-page document. Career claims are user-approved
content, not an independent employer verification. The broader portfolio refresh
and chatbot knowledge/runtime publication remain separate work.

Principal engineer: a route-scoped presentation projects one approved content
model and serves immutable approved artifacts through the existing public path.
Undergraduate: one JSON file supplies the sections; the PDF button downloads the
existing file rather than generating a different resume in the browser.
Non-technical: visitors can read the full resume, jump to a section, or download
the same approved PDF with one click.
