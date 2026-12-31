# AdSense-friendly design checklist (development, not approved)
- Read official pre-application guidance: https://support.google.com/adsense/answer/7299563?hl=en and official publisher rules before adding any ad code.
- Homepage has a clear working-tool entry, category links, original explanatory examples, FAQs, and privacy/about/editorial/terms links.
- Planned category pages are clearly labelled and contain teaching examples. Do not request ads or indexing on incomplete content.
- No ad network, analytics, fake ad slots, ads.txt, tracking, or account identifier is configured. Do not add these without owner's direction.
- When approved, use separated responsive content placements, not adjacent to Convert, download, navigation or result controls. Avoid layout shift, misleading buttons and ad-heavy pages.
- Before launch: complete monitored contact details, review policies against actual hosting and advertising, verify relevant consent requirements, tests, security advisories, indexability and sitemap. No approval guarantees.


## Review on 31 December 2026
Five substantive information pages (About, Contact, Privacy, Terms and Editorial Guidelines) are accessible from the footer and have canonical URLs. Seven sampled local and live pages returned 200, with no external ad/analytics scripts, Cloudflare Insights beacon or Set-Cookie header. Public DNS shows Cloudflare Email Routing MX, but that does not verify the recipient or inbox delivery. Test the alias before applying. Current privacy copy explicitly explains local Morse WAV/text downloads and current no-ad state; future advertising disclosures remain conditional. Do not invent an AdSense publisher ID or enable ads before owner approval. When advertising is activated, review the actual Google code, data uses, ads.txt instruction and certified CMP for relevant regions. See https://support.google.com/adsense/answer/7299563 and https://support.google.com/publisherpolicies/answer/48182 and https://support.google.com/adsense/answer/13554116. No application, ads.txt, CMP or ad code was submitted during this review.


## Owner-approved GA4 update, 31 December 2026
Use only G-J0KRBEEKDS with basic opt-in consent and production canonical host gating. No GTM container or advertising tag. The user must turn off Cloudflare Web Analytics automatic beacon injection, disable Enhanced Measurement (especially forms, site search and history-based pageviews), and leave Google Signals/advertising personalization off for this web stream. Deploy only with permission; verify no GA requests before consent, one sanitized pageview after allow, and no further collection after rejection/revocation. Reference: https://support.google.com/analytics/answer/10000067 and https://developers.google.com/tag-platform/security/guides/csp. Cloudflare hosting request logs are distinct from optional client-side analytics.
