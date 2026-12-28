# Contact form Worker

Handles `POST /api/contact` for the form on `/contact/`. It checks the Cloudflare Turnstile token on
the server, then emails the message to the site owner. Runs on the Workers free plan.

- The form is `layouts/shortcodes/form-contact.html`; its settings are `[params.contactForm]` in
  `hugo.toml`.
- The WAF rule "Block unexpected HTTP methods" has an exception for `POST /api/contact`. Renaming the
  path means updating that rule too.

## Test and deploy

```bash
cd workers/contact
npm test
npx wrangler deploy
```

Secrets are stored in Cloudflare, not in this repo. Set them once:

```bash
npx wrangler secret put TURNSTILE_SECRET   # Turnstile widget secret
npx wrangler secret put CONTACT_TO         # verified Email Routing address
```
