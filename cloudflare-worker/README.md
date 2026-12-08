# Plotkai Contact & Growth Roadmap Cloudflare Worker

Receives form submissions from `plotkai.in` (`/contact/` and `/start-project/`), validates **Cloudflare Turnstile** CAPTCHA + honeypot + headers, and sends formatted ticket emails directly to **`support@plotkaiinteractive.zohodesk.in`** with `Reply-To` set to the customer's email so Zoho Desk creates tickets under the requester.

## 1. Prerequisites in Cloudflare Dashboard

1. **Verify Zoho Desk Email in Cloudflare Email Routing** (free, no external email API needed):
   - Go to **Cloudflare Dashboard → `plotkai.in` → Email → Email Routing → Destination addresses**.
   - Add `support@plotkaiinteractive.zohodesk.in`.
   - Cloudflare sends a verification email (which creates a ticket in Zoho Desk). Open that ticket and click the verification link.
2. **Create a Cloudflare Turnstile Widget** (free CAPTCHA):
   - Go to **Cloudflare Dashboard → Turnstile → Add Widget**.
   - Hostnames: `plotkai.in`, `www.plotkai.in` (and `localhost` if testing locally).
   - Widget Mode: **Managed** (or Invisible).
   - Copy your **Site Key** and **Secret Key**.

## 2. Deploy the Worker

### Option A: Using Wrangler CLI
```bash
cd cloudflare-worker
npx wrangler login
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler deploy
```

### Option B: Uploading via Cloudflare Dashboard
1. Go to **Workers & Pages → Create → Create Worker**, name it `plotkai-contact-worker`.
2. Paste `src/index.js` into the editor (or upload via Wrangler / Git integration).
3. Under **Settings → Bindings → Add → Email Routing (`send_email`)**:
   - Variable name: `SEND_EMAIL`
   - Destination address: `support@plotkaiinteractive.zohodesk.in`
4. Under **Settings → Variables and Secrets**:
   - Add secret `TURNSTILE_SECRET_KEY` = your Turnstile Secret Key.
   - Add variables:
     - `TO_EMAIL` = `support@plotkaiinteractive.zohodesk.in`
     - `FROM_EMAIL` = `noreply@mail.plotkai.in` (must be on your Cloudflare Email Routing domain/subdomain)
     - `FROM_NAME` = `Plotkai Website`
     - `ALLOWED_ORIGINS` = `https://plotkai.in,https://www.plotkai.in,http://localhost:1313`
5. (Optional) Add a custom route or custom domain such as `https://api.plotkai.in/contact` or use your `*.workers.dev` URL.

> **Alternative Transport (Resend):** If you prefer not to use Cloudflare Email Routing, remove `[[send_email]]` from `wrangler.toml` and set the `RESEND_API_KEY` secret instead. The worker automatically falls back to Resend when `SEND_EMAIL` is not bound.

## 3. Connect `plotkai.in` (`hugo.toml`)

Update `[params]` in `hugo.toml`:

```toml
[params]
  contactWorkerUrl = "https://plotkai-contact-worker.<your-subdomain>.workers.dev"
  turnstileSiteKey = "<your-turnstile-site-key>"
```

Rebuild & push to `main` so GitHub Actions deploys the updated site.
