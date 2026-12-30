# Contact form setup (Cloudflare Workers Free)

The contact form displays only contact@convertdigits.com. Its receiving address is supplied separately as the Worker secret CONTACT_DESTINATION; do not add it to source, Wrangler public vars, client HTML, analytics or Git. All calculators remain static/client-local. Only /api/contact invokes the Worker.

Before public launch, in your Cloudflare account:
1. In Email Service, add and verify your private inbox as a destination address. Set up Email Routing for contact@convertdigits.com to forward to that verified destination, reviewing any existing MX records before changing them. If using outbound Email Sending, onboard the sending domain and confirm sender authentication. Verified-destination sending is supported on Workers Free; no arbitrary-recipient sending is used.
2. Create a managed Turnstile widget for convertdigits.com (and www only if used). The code checks the verification hostname and action contact_form.
3. In the Worker settings, bind CONTACT_EMAIL to Email Service, with allowed sender contact@convertdigits.com. Restrict the destination in the dashboard if available without putting it in a public config file. The code ignores any client-supplied recipient. The rate limiter is configured in wrangler.jsonc.
4. Set Cloudflare Worker secrets CONTACT_DESTINATION (your verified private inbox), TURNSTILE_SITE_KEY (public widget key), TURNSTILE_SECRET (private verification key). Use the dashboard's Secrets section, or run separate interactive commands after the Worker exists: npx wrangler secret put CONTACT_DESTINATION, npx wrangler secret put TURNSTILE_SITE_KEY, npx wrangler secret put TURNSTILE_SECRET. Do not put values in commands or commit files.
5. Deploy the existing Worker with static assets only when the owner approves. Open /contact/, verify the widget, send a harmless test message and confirm receipt in the destination inbox. Test forwarding to the public alias separately. The API reports accepted submissions, not guaranteed inbox delivery. Until the setup is complete the local static form is disabled, rather than falsely claiming a send.

Official references:
- https://developers.cloudflare.com/email-service/platform/pricing/
- https://developers.cloudflare.com/email-service/get-started/send-emails/
- https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/
- https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- https://developers.cloudflare.com/workers/static-assets/binding/

No Cloudflare configuration, DNS change, Git push, real email send or deployment was made during the local implementation. Do not use a paid plan just to send feedback to the verified owner inbox.
