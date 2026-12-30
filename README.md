# ConvertDigits.com
Independent Astro static development project. No backend, paid API, analytics, ads, or deployed infrastructure. The first tool is a standard two-way Roman numeral converter. Other categories are a roadmap, not functional routes.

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
