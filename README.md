# ConvertDigits.com
Independent Astro static development project. No backend, paid API, analytics, ads, or deployed infrastructure. The five working Roman numeral tools are the two-way converter, arithmetic calculator, date converter, chart and tattoo/font preview. Numeric tools support 1–1,000,000 using overline notation above 3,999; dates retain the separately documented Gregorian year range of 1–3,999. The homepage and five category guides are available; unimplemented tools are clearly marked as planned, without fake tool routes. About, editorial guidelines, privacy and draft terms are included.

## Local development
On Windows, run `npm.cmd install`, then `npm.cmd run dev`. Open the localhost URL printed in the terminal. `npm.cmd test` runs unit tests, `npm.cmd run build` creates static `dist/`, `npm.cmd run preview` previews the build. Node 24.20.0 pinned in `.node-version`.

## Cloudflare deployment plan (not deployed)
New Cloudflare projects: static assets on Workers (no Worker code needed). `wrangler.jsonc` configures dist, trailing slash handling and proper 404 status. Use `npm run build` before deployment. For Cloudflare Pages if preferred: Astro preset, build command `npm run build`, output `dist`, NODE_VERSION 24.20.0. Official references: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/ and https://developers.cloudflare.com/pages/configuration/build-configuration/ . Connect owner-approved Git and custom domain only when requested. No credentials or secrets in this repository.

## Launch checklist
Existing draft metadata intentionally uses noindex, follow; domain canonical is https://convertdigits.com. Add sitemap only for approved working pages and real contact, privacy and terms details; explicitly remove noindex when ready, verify robots/sitemap/canonicals, real browser tests, accessible navigation, security audit, hosting DNS/HTTPS and redirects. Do not auto-publish or add tracking/ads. See docs/ROADMAP.md, DESIGN.md and CONTENT-GUIDE.md.

## Cloudflare CLI commands
Wrangler 4.177.0 is pinned as a local dev dependency; no global install or Astro Cloudflare adapter is necessary for this static-assets site.
- `npm run cf:preview` builds and starts the local Wrangler emulator.
- `npm run cf:check` builds and runs `wrangler deploy --dry-run` (no upload or account login).
- `npm run cf:deploy` performs a real deployment; use only with owner approval and verified Cloudflare account/domain setup.
Verified 30 December 2026: five tests and four-page build passed, Wrangler dry run read 13 static assets, localhost returned HTTP 200 for home/converter/privacy and HTTP 404 for an unknown route. npm audit still reports five existing Astro/SVGO-related findings (3 moderate, 2 high); no forced downgrade.

## Homepage and category verification
12 HTML pages generated; titles and descriptions unique, all noindex, 11 self-canonicals (404 excluded), zero broken internal links. Five Roman unit tests passed and 42 real Chrome responsive checks across home, five category guides and converter at 360, 768 and 1280 pixels in light and dark themes. FAQ and converter interactions passed. AdSense review checklist in docs/ADSENSE-READINESS.md; contact and launch approval still pending.

## Theme and navigation verification
Light, Dark and System modes persist locally across pages; System follows OS changes. Header has desktop and mobile navigation with keyboard-accessible controls. Shared navy footer links real categories, working tools and policies. 99 Chrome responsive checks across 11 pages, three themes and three viewport widths passed; theme persistence, explicit override, OS changes, mobile menu and Roman converter regression passed. 12 pages built, zero broken links.

## Scroll and drawer verification
Shared icon-based Light/Dark/System menu, scroll-triggered Back to Top button with smooth scrolling and reduced-motion fallback, animated mobile right-side navigation dialog. 66 responsive browser checks across 11 routes, two explicit themes and three viewport widths; saved theme, Escape/backdrop dismissal, route navigation, smooth scroll and footer-to-top tested. 12-page build, five unit tests and zero broken links; no deployment.

## Roman converter page verification
Blank initial input/result, explicit Convert submission, cleared stale results on input edits, separate errors, copy and clear. Six unit tests include all 3,999 round trips. 26 browser conversion checks, clipboard readback, direction reset, nine visible FAQs with matching FAQPage markup, 31 chart values, eight responsive light/dark checks. WebPage, WebApplication, BreadcrumbList and FAQPage JSON-LD is truthful; no fake ratings or rich-result guarantee. All 12 HTML pages built, noindex retained and zero broken links.

## Roman calculator verification
13 static pages, 12 unit tests, 18 real-browser arithmetic and validation checks, 8 responsive checks, clipboard, eight FAQs matching JSON-LD, explicit Calculate-only results and zero broken links. Decimal results are kept when Roman notation is unavailable; nonterminating fractions retain exact reduced fraction and marked approximation. Other tools remain planned. No deployment.

## Roman category and million-range verification
All five Roman numeral pages implemented and cross-linked (20 in-article links). Separate convention: conventional notation through 3,999; marked thousands use Unicode overline plus ASCII underscore per letter through 1,000,000. Date-based tools validate the proleptic Gregorian calendar and keep a separately stated year range of 0001–3999. Full build 16 HTML pages, 32 unit tests, 36 combined browser responsive checks, 20 converter/calculator/date checks, zero broken links. No push or deployment.
