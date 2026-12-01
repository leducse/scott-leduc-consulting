# Site theme and content refresh

December 1, 2026. Mode: portfolio. Extend the published resume's warm neutral and
green palette to the rest of Decision Layer, improve readable contrast, and make
About consistent with the approved shared resume profile.

## Scope

Start from published main `54cc5b3`, preserving the current resume, exact PDF and
patched dependencies. Reconcile the useful November frontend draft into this
isolated checkout. Do not copy credential files, backend deletions, or unrelated
agent runtime changes from the original dirty checkout.

Use shared semantic surface, ink and brand tokens. Remove legacy blue/cyan/purple
chrome across portfolio pages, capability pages, case studies, forms and demos.
Keep categorical/status meaning in analytical interfaces. About should derive
summary, career chronology, expertise, education and certifications from the
same approved profile as the resume. Do not invent or enlarge professional claims.

## Acceptance

- Normal text meets WCAG AA contrast (4.5:1); large text and meaningful graphical
  controls meet 3:1, with visible keyboard focus and legible form placeholders.
- Check rendered pages and interactive states, not only palette swatches.
- Main navigation, footer, portfolio tabs, contact controls, capability pages,
  representative historical and new case studies, chat controls and demo shells
  use the shared theme. No horizontal overflow at mobile/tablet/desktop widths.
- No emojis or decorative text arrows; use standard keyboard punctuation and small SVG icons.
- About agrees with the resume's role titles, dates and certifications, and links
  to the published resume/download. Existing PDF bytes remain unchanged.
- Preserve public routes and working interactive entry points; new portfolio
  destinations must resolve. Contact tests must not send a message, and no paid
  model invocation is needed for theme acceptance.
- Production build, TypeScript, lint for changed source, dependency audit, browser
  interactions, rendered contrast checks and release review pass before publishing.
- Confirm Amplify completion and live content, styles and resume download identity.

## Delivery

Source: `/Users/scottleduc/Projects/.worktrees/decision-layer-site`, branch
`feat/site-theme-and-about`. The original draft checkout remains preserved.
Use the existing Amplify main-branch pipeline, then record live verification.
