# Contact setup (email-only, no Worker)

ConvertDigits no longer uses a contact API Worker, Turnstile widget, `send_email` binding, rate limiter, or `/api/contact` endpoint. The entire site is hosted as pure static assets on Cloudflare Workers (`output: 'static'`, zero Worker invocations).

The [Contact us](../src/pages/contact.astro) page displays the public business address `contact@convertdigits.com` with:
- A direct `mailto:contact@convertdigits.com` link and button (prefilling tool name and URL when reached from a tool's `Report an issue` link via URL fragment).
- A **Copy email** button using the shared `copyWithFeedback` toast helper.

## Owner setup before receiving email
1. In Cloudflare Dashboard → `convertdigits.com` → **Email → Email Routing**, add and verify your private destination inbox (never commit it to Git).
2. Review any existing MX records before enabling Email Routing.
3. Add a custom address route forwarding `contact@convertdigits.com` to your verified destination inbox.
4. Send a test email from an external account to `contact@convertdigits.com` and confirm it arrives.

Official reference:
- https://developers.cloudflare.com/email-routing/
