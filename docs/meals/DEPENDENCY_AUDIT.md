# Meal planner dependency audit

Audited: 2026-11-30

## Current result
User-approved local remediation is installed. Both `npm audit --json` and
`npm audit --omit=dev --json` exit 0 and report zero vulnerabilities in all severity
categories. This reports known advisory coverage, not a guarantee that no vulnerabilities exist.
Current verification passes with the private installation: 64 native tests, TypeScript,
ESLint, scoped secret patterns, production build, 39 security boundary tests plus
built-server smoke, and desktop/mobile browser paths. The approved two-line named
reconnect callback fixes the updated hooks lint rule without suppressing it. A read-only
review found no new blocking dependency or patch findings.

Legacy generated Next.js types were moved aside before regenerating them with the
new version. Type generation alone had left old route-level generated files in place;
the clean regeneration and subsequent build/gate pass resolve that migration issue.

| Existing direct dependency | Before manifest | After / installed |
|---|---|---|
| next | 16.0.1 | 16.4.6 |
| eslint-config-next | 16.0.1 | 16.4.6 |
| @aws-sdk/client-ses | ^3.958.0 | ^3.1179.0 / 3.1179.0 |
| @aws-sdk/credential-provider-node | ^3.958.0 | ^3.972.99 / 3.972.99 |
| @aws-sdk/credential-providers | ^3.958.0 | ^3.1179.0 / 3.1179.0 |

Installation: `npm install --ignore-scripts --no-fund`, then
`npm audit fix --ignore-scripts --no-fund` for compatible transitive fixes. No forced
major upgrade or new top-level dependency was added. Package lifecycle scripts were disabled.
The isolated node_modules symlink was detached first; this checkout now has its own
package directory. The original portfolio manifests and working-tree status match
the pre-install baseline.

The initial post-install audit had eight remaining entries (one production and seven
development). Compatible transitive patches cleared those too, including source-map-js,
minimatch, brace-expansion, flatted, js-yaml, picomatch, ajv and humanfs.

The member-account release reuses existing SigV4 packages and native fetch; no new
dependency was added. Full and production audits were rerun on 2026-11-30 and remain zero.

## Before approved remediation

The following is the preserved baseline that motivated the approved update.

Audited: 2026-11-29

Command: `npm audit --omit=dev --json`

Baseline result: release blocked; 25 affected production package entries (2 critical, 23 high). These are package-level entries, not a count of independent advisories.

At this baseline, package manifests and the lockfile were unchanged from base `4c09470`; the local feature checks passed but the dependency tier failed.

| Package | Severity | Direct dependency | Reported remediation |
|---|---|---|---|
| @aws-sdk/client-cognito-identity | high | no | available |
| @aws-sdk/client-ses | high | yes | available |
| @aws-sdk/client-sso | high | no | available |
| @aws-sdk/core | high | no | available |
| @aws-sdk/credential-provider-cognito-identity | high | no | available |
| @aws-sdk/credential-provider-env | high | no | available |
| @aws-sdk/credential-provider-http | high | no | available |
| @aws-sdk/credential-provider-ini | high | no | available |
| @aws-sdk/credential-provider-login | high | no | available |
| @aws-sdk/credential-provider-node | high | yes | available |
| @aws-sdk/credential-provider-process | high | no | available |
| @aws-sdk/credential-provider-sso | high | no | available |
| @aws-sdk/credential-provider-web-identity | high | no | available |
| @aws-sdk/credential-providers | high | yes | available |
| @aws-sdk/middleware-user-agent | high | no | available |
| @aws-sdk/nested-clients | high | no | available |
| @aws-sdk/token-providers | high | no | available |
| @aws-sdk/util-user-agent-node | high | no | available |
| @aws-sdk/xml-builder | high | no | available |
| fast-xml-parser | critical | no | available |
| nanoid | high | no | available |
| next | critical | yes | next 16.4.6 |
| postcss | high | no | next 16.4.6 |
| sharp | high | no | next 16.4.6 |
| source-map-js | high | no | available |

## Primary advisory references

- [fast-xml-parser has RangeError DoS Numeric Entities Bug](https://github.com/advisories/GHSA-37qj-frw5-hhjh)
- [fast-xml-parser has an entity encoding bypass via regex injection in DOCTYPE entity names](https://github.com/advisories/GHSA-m7jm-9gc2-mpf2)
- [fast-xml-parser affected by DoS through entity expansion in DOCTYPE (no expansion limit)](https://github.com/advisories/GHSA-jmr7-xgp7-cmfj)
- [fast-xml-parser has stack overflow in XMLBuilder with preserveOrder](https://github.com/advisories/GHSA-fj3w-jwp8-x2g3)
- [fast-xml-parser affected by numeric entity expansion bypassing all entity expansion limits (incomplete fix for CVE-2026-26278)](https://github.com/advisories/GHSA-8gc5-j5rx-235r)
- [Entity Expansion Limits Bypassed When Set to Zero Due to JavaScript Falsy Evaluation in fast-xml-parser](https://github.com/advisories/GHSA-jp2q-39xq-3w4g)
- [fast-xml-parser: Quadratic CPU consumption scanning unterminated stop-node tags](https://github.com/advisories/GHSA-474x-hrwr-fgx4)
- [fast-xml-parser XMLBuilder: XML Comment and CDATA Injection via Unescaped Delimiters](https://github.com/advisories/GHSA-gh4j-gqv2-49f6)
- [nanoid: non-secure generators can loop indefinitely with negative size](https://github.com/advisories/GHSA-28wg-ghj8-5hjv)
- [nanoid: custom generators can loop indefinitely when size is zero](https://github.com/advisories/GHSA-2v37-7h3g-55p8)
- [nanoid: Integer Overflow or Wraparound](https://github.com/advisories/GHSA-xwg4-73v4-xw9w)
- [Next.js is vulnerable to RCE in React flight protocol](https://github.com/advisories/GHSA-9qr9-h5gf-34mp)
- [Next Server Actions Source Code Exposure ](https://github.com/advisories/GHSA-w37m-7fhw-fmv9)
- [Next Vulnerable to Denial of Service with Server Components](https://github.com/advisories/GHSA-mwv6-3258-q52c)
- [Next.js self-hosted applications vulnerable to DoS via Image Optimizer remotePatterns configuration](https://github.com/advisories/GHSA-9g9p-9gw9-jx7f)
- [Next.js HTTP request deserialization can lead to DoS when using insecure React Server Components](https://github.com/advisories/GHSA-h25m-26qc-wcjf)
- [Next.js: HTTP request smuggling in rewrites](https://github.com/advisories/GHSA-ggv3-7p47-pfv8)
- [Next.js: Unbounded next/image disk cache growth can exhaust storage](https://github.com/advisories/GHSA-3x4c-7xq6-9pq8)
- [Next.js: Unbounded postponed resume buffering can lead to DoS](https://github.com/advisories/GHSA-h27x-g6w4-24gq)
- [Next.js: null origin can bypass Server Actions CSRF checks](https://github.com/advisories/GHSA-mq59-m269-xvcx)
- [Next.js: null origin can bypass dev HMR websocket CSRF checks](https://github.com/advisories/GHSA-jcc7-9wpm-mj36)
- [Next.js has Unbounded Memory Consumption via PPR Resume Endpoint ](https://github.com/advisories/GHSA-5f7q-jpqc-wp7h)
- [Next.js has a Denial of Service with Server Components](https://github.com/advisories/GHSA-q4gf-8mx6-v5v3)
- [Next.js Vulnerable to Denial of Service with Server Components](https://github.com/advisories/GHSA-8h8q-6873-q5fj)
- [Next.js's Middleware / Proxy redirects can be cache-poisoned](https://github.com/advisories/GHSA-3g8h-86w9-wvmq)
- [Next.js vulnerable to cross-site scripting in App Router applications using CSP nonces](https://github.com/advisories/GHSA-ffhc-5mcf-pf4q)
- [Next.js vulnerable to cache poisoning via collisions in React Server Component cache-busting](https://github.com/advisories/GHSA-vfv6-92ff-j949)
- [Next.js has cross-site scripting in beforeInteractive scripts with untrusted input](https://github.com/advisories/GHSA-gx5p-jg67-6x7h)
- [Next.js vulnerable to Denial of Service via connection exhaustion in applications using Cache Components](https://github.com/advisories/GHSA-mg66-mrh9-m8jx)
- [Next.js has a Denial of Service in the Image Optimization API](https://github.com/advisories/GHSA-h64f-5h5j-jqjh)
- [Next.js vulnerable to server-side request forgery in applications using WebSocket upgrades](https://github.com/advisories/GHSA-c4j6-fc7j-m34r)
- [Next.js has a Middleware / Proxy bypass through dynamic route parameter injection](https://github.com/advisories/GHSA-492v-c6pp-mqqv)
- [Next.js vulnerable to cache poisoning in React Server Component responses](https://github.com/advisories/GHSA-wfc6-r584-vfw7)
- [Next.js has a Middleware / Proxy bypass in App Router applications via segment-prefetch routes](https://github.com/advisories/GHSA-267c-6grr-h53f)
- [Next.js has a Middleware / Proxy bypass in Pages Router applications using i18n](https://github.com/advisories/GHSA-36qx-fr4f-26g5)
- [Next.js: Middleware / Proxy bypass in App Router applications using Turbopack and single locale](https://github.com/advisories/GHSA-6gpp-xcg3-4w24)
- [Next.js: Denial of Service in App Router using Server Actions](https://github.com/advisories/GHSA-m99w-x7hq-7vfj)
- [Next.js: Server-Side Request Forgery in Server Actions on custom servers](https://github.com/advisories/GHSA-89xv-2m56-2m9x)
- [Next.js: Cache confusion of response bodies for requests with bodies](https://github.com/advisories/GHSA-68g3-v927-f742)
- [Next.js: Cache confusion of response bodies for requests with bodies containing invalid UTF-8 byte sequences](https://github.com/advisories/GHSA-4633-3j49-mh5q)
- [Next.js: Unbounded Server Action payload in Edge runtime](https://github.com/advisories/GHSA-4c39-4ccg-62r3)
- [Next.js: Server-Side Request Forgery in rewrites via attacker-controlled destination hostname](https://github.com/advisories/GHSA-p9j2-gv94-2wf4)
- [Next.js: Denial of Service in the Image Optimization API using SVGs](https://github.com/advisories/GHSA-q8wf-6r8g-63ch)
- [Next.js: Unauthenticated disclosure of internal Server Function endpoints](https://github.com/advisories/GHSA-955p-x3mx-jcvp)
- [Next.js: Unauthenticated Remote Code Execution on windows-hosted servers](https://github.com/advisories/GHSA-p293-qw3h-jr36)
- [Next.js: Unauthenticated Remote Code Execution in Image Optimization API when AVIF files are used](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4)
- [Next.js has cache poisoning of SSG and ISR pages in self-hosted applications](https://github.com/advisories/GHSA-4jqv-mc3x-m676)
- [Next.js has information disclosure in development server's Model Context Protocol endpoint](https://github.com/advisories/GHSA-39w2-rjm5-chcv)
- [Next.js has information disclosure in App Router metadata image routes via dynamicParams bypass](https://github.com/advisories/GHSA-f87g-xv8r-7p7x)
- [Next.js has cache poisoning in SSG/ISR rendering that leads to cross-user content substitution and persistent denial of service](https://github.com/advisories/GHSA-mcj8-r9mp-w47p)
- [Next.js has Server-Side Request Forgery in Image Optimization](https://github.com/advisories/GHSA-cjq9-62q9-8jv4)
- [Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used](https://github.com/advisories/GHSA-2464-fhr4-w9xw)
- [Next.js: Denial of Service in App Router using Server Actions](https://github.com/advisories/GHSA-p3m5-59mp-jv5r)
- [Next.js: Unauthenticated Remote Code Execution in `use cache` functions returning typed arrays](https://github.com/advisories/GHSA-673q-mjm6-r5xr)
- [Next.js has a Middleware / Proxy bypass in App Router applications via segment-prefetch routes - Incomplete Fix Follow-Up](https://github.com/advisories/GHSA-26hh-7cqf-hhc6)
- [Next.js: SVG rejection bypass in the image optimization](https://github.com/advisories/GHSA-7qx7-33qx-rqx2)
- [Next.js: HttpOnly cookie exposure through internal response header on Next.js Edge runtime routes](https://github.com/advisories/GHSA-f3mh-rxg3-f5g2)
- [Next.js: Cross-client response injection and disclosure in self-hosted Next.js applications forwarding fetched responses](https://github.com/advisories/GHSA-pc58-hwjq-p385)
- [Next.js: Cross-user cache disclosure and poisoning in Next.js use cache with binary arguments](https://github.com/advisories/GHSA-rhh4-g77r-r9qj)
- [PostCSS has XSS via Unescaped </style> in its CSS Stringify Output](https://github.com/advisories/GHSA-qx2v-qp2m-jg93)
- [PostCSS: Arbitrary file read and information disclosure via attacker-controlled sourceMappingURL in CSS comments](https://github.com/advisories/GHSA-6g55-p6wh-862q)
- [PostCSS: incomplete fix of GHSA-6g55-p6wh-862q — attacker-controlled sourceMappingURL reads arbitrary .map files when `from` is unset](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp)
- [PostCSS: Path Traversal in Previous Source Map Auto-Loading (sourceMappingURL) leads to Arbitrary .map File Disclosure](https://github.com/advisories/GHSA-r28c-9q8g-f849)
- [sharp inherited vulnerabilities in libvips: CVE-2026-33327, CVE-2026-33328, CVE-2026-35590, CVE-2026-35591](https://github.com/advisories/GHSA-f88m-g3jw-g9cj)
- [sharp: Vulnerabilities in libheif: GHSA-g89c-p67h-r497 and GHSA-2jg2-4ch7-h545](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c)
- [sharp : Vulnerability in librsvg dependency CVE-2026-96889](https://github.com/advisories/GHSA-wq5f-xc86-pv6w)
- [source-map-js allows event-loop denial of service through indexed source-map section offsets](https://github.com/advisories/GHSA-68fv-2mgg-jv7q)

## Approved remediation boundary

Scott explicitly approved the existing Next.js/AWS SDK dependency-family updates, affected transitives and a private local installation on 2026-11-29. That remediation covered local verification and commits. The subsequent user instruction to deploy authorized isolated meal hosting and its branch publication; see [DEPLOYMENT.md](DEPLOYMENT.md). Actual sends, live schedules and purchases remain outside both phases.
