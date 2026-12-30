# ConvertDigits.com
Independent Astro static project. All calculators are browser-local; only the optional Cloudflare contact endpoint uses a Worker. No paid API, analytics, ads, or deployment performed. The five working Roman numeral tools are the two-way converter, arithmetic calculator, date converter, chart and tattoo/font preview. Numeric tools support 1–1,000,000 using overline notation above 3,999; dates retain the separately documented Gregorian year range of 1–3,999. The homepage and five category guides are available; unimplemented tools are clearly marked as planned, without fake tool routes. About, editorial guidelines, privacy and draft terms are included.

## Local development
On Windows, run `npm.cmd install`, then `npm.cmd run dev`. Open the localhost URL printed in the terminal. `npm.cmd test` runs unit tests, `npm.cmd run build` creates static `dist/`, `npm.cmd run preview` previews the build. Node 24.20.0 pinned in `.node-version`.

## Cloudflare deployment plan (not deployed)
Cloudflare Workers serves static assets and runs the contact-only endpoint. `wrangler.jsonc` configures dist, trailing slash handling and proper 404 status. Use `npm run build` before deployment. For Cloudflare Pages if preferred: Astro preset, build command `npm run build`, output `dist`, NODE_VERSION 24.20.0. Official references: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/ and https://developers.cloudflare.com/pages/configuration/build-configuration/ . Connect owner-approved Git and custom domain only when requested. No credentials or secrets in this repository.

## Launch checklist
Production metadata uses index, follow for finished pages; the 404 and API endpoints remain noindex. The domain canonical is https://convertdigits.com and sitemap.xml lists finished pages. Before deploying verify contact delivery and public business alias, review policies, hosting DNS/HTTPS, redirects and security. Do not auto-publish or add tracking/ads. See docs/ROADMAP.md, DESIGN.md and CONTENT-GUIDE.md.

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

## Calendar tools verification
Six independent calendar conversion pages (Gregorian/Julian, Indian National Saka, Hindu Panchang estimate, Hebrew, tabular civil Hijri, Nepali BS/AD) are available from the dedicated calendar hub. Each has a free local result PDF, copy, explicit Convert/Clear, documented method, range and validation, and a cross-linked related-tools section. PDF generation uses pinned pdf-lib 1.17.1 only on demand; Hindu calculations use pinned MIT Astronomy Engine 2.1.19; Nepali dates use the bounded MIT-licensed 3.4.2 dataset with documented source checks. Astronomy and Nepali data notices remain under public/licenses; PDF library notices are kept in docs/PDF-LIBRARY-LICENSES.md and the compiled PDF JavaScript bundle, without a public notice page. External HTTP(S) links open a separate secure tab, internal links remain in the current tab. No deployment.

## Numbers in words and number systems
Four number-word tools and four base conversion tools are implemented with browser-local arithmetic, explicit Convert and Clear, independent page content, examples, related links, FAQ and application schema, and consistent clipboard confirmation. Integer base conversions are exact; fraction expansions identify recurring blocks or a truncated 32-digit approximation, with exact decimal rational output. Tests verified 30 page-specific conversion examples, 12 additional interactions, 40 responsive layouts, 8 copy-button checks and 12 cross-links for the base tools. The earlier copy feedback verification covered 14 copy-enabled tools and 23 checks, including rejection and auto-dismiss. All 31 preview pages have unique titles and descriptions and no broken internal links. No deployment.

## Date & Time tools
Five working date/time pages: Date Difference Calculator (elapsed/inclusive calendar days and weeks), Business Days Calculator (custom weekdays, endpoint choices, duplicate-safe holidays), Time Zone Converter (browser IANA rules, explicit DST gap/overlap handling, source range 1970–2100), Unix Timestamp Converter (explicit seconds/milliseconds, UTC and optional local time), Week Number Calculator (two-way ISO week date). All run locally, with verified domain-specific examples, FAQs and schema. Final verification: 121/121 unit tests, 36 static pages with unique titles/descriptions, zero broken internal links, 23 browser functional scenarios, 5 copy checks using isolated clipboard stubs, 20 directional related-tool links, 48 responsive light/dark checks, 52 secure external links and no runtime errors. All 24 tools are available in the local preview. No Git push/deploy; preview remains noindex until launch approval.

## Homepage, contact form and production SEO
Homepage provides a searchable directory of all 24 direct tool links, site name schema, FAQ schema and responsive layout. The production build has 35 indexable canonical HTML pages in sitemap.xml, robots.txt allows public pages and excludes API URLs; the 404 is noindex. Preview labels and the footer text back-to-top link have been removed, while the floating scroll button stays. The contact screen displays contact@convertdigits.com and sends only through a verified Cloudflare Worker email binding. See docs/CONTACT-FORM-SETUP.md before deployment. Do not add the private destination to Git; no real email delivery has been tested yet. Local isolated browser and Worker mock tests do not prove live delivery.
## Additional high-intent tools (31 December 2026)
Binary Translator (strict UTF-8 text/byte translation), Time Card Calculator (weekly/biweekly hours and breaks), Military Time Converter (12/24-hour clock formats), Add or Subtract Date Calculator (Gregorian days, weeks, months, years with explicit month-end adjustment). Hours to Decimal is an independent two-way conversion section inside Time Duration Calculator instead of a redundant landing page. Final local verification: 29 working tools, 41 static HTML pages (40 canonical indexable sitemap URLs plus the noindex 404), 153/153 unit tests, 22 additional browser scenarios, 5 isolated clipboard checks, 56 responsive checks, zero broken internal links or runtime errors. No Git push/deployment. Contact delivery remains subject to the Cloudflare configuration described in docs/CONTACT-FORM-SETUP.md.

## Character encoding extension
The Binary Translator now includes an independent Character Encoding Converter at #character-encoding: strict ASCII, UTF-8, UTF-16 LE/BE; text, binary, hex and Unicode scalar input with four copyable result formats. Same URL and canonical, 29 working tools, 40 sitemap URLs. Verified 160/160 unit tests, 41-page build, 12 browser scenarios, 2 clipboard checks, 8 responsive light/dark checks, matching 8 FAQs/schema and zero broken links or runtime errors. No deployment.
