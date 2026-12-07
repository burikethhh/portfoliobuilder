# Split Deployment Guide: Vercel (Frontend) + Laptop Docker (Backend)

This repository runs as:
- **Frontend (`dist/`) on Vercel** — serves `getting-started.html`, `index.html`, all 77 templates, photo compression, live Click & Edit, and ZIP/HTML/PHP export globally via CDN.
- **Backend (`server/index.js`) in Docker on your laptop** — handles cloud Save / Share (`POST /api/portfolios`, `GET /api/portfolios/:id`) and persists JSON files to your local `./data/portfolios` and `./uploads` folders.

---

## 1. Start the Backend on Your Laptop (Docker)

From the project folder (`b:\Projects\portfoliobuilder`):

```powershell
# Adaptive start: uses port 3001 if free, or automatically picks 3002, 3003, ... if occupied
npm run docker:up
```

Verify health on the mapped port shown in the output (default `3001`, or `3002`+ if fallback triggered):

```powershell
curl http://localhost:3001/api/health
```

### Expose an HTTPS URL for Vercel (Cloudflare Tunnel via `Dockerfile.tunnel`)

Browsers block HTTPS pages (`https://portfolio.keth.website`) from calling `http://localhost` or plain `http://` IPs across networks. Start the stack with the Alpine-based `tunnel` service (built from `Dockerfile.tunnel`):

```powershell
npm run docker:tunnel
```

When `./data/cloudflared/config.yml` and `./data/cloudflared/credentials.json` exist (configured for **`https://portfolio-api.keth.website`**), `npm run docker:up` automatically starts both `keth-portfolio-api` and `keth-portfolio-tunnel` (pass `-- --no-tunnel` to start only `api`). Otherwise, `tunnel` falls back to `CLOUDFLARE_TUNNEL_TOKEN` or a quick `trycloudflare.com` URL (`docker logs keth-portfolio-tunnel`).

---

## 2. Deploy the Frontend to Vercel

1. Push your repo to GitHub (`git push`) or deploy directly via Vercel CLI (`npx vercel --prod`).
2. Vercel automatically reads `vercel.json`:
   - **Build Command**: `npm run build:templates && npm run build`
   - **Output Directory**: `dist`
   - **Root Redirect**: `/` → `/getting-started.html`
3. In **Vercel Project Settings → Environment Variables**, set:
   - `VITE_API_BASE_URL` = `https://portfolio-api.keth.website` (no trailing slash)
4. Trigger a redeploy on Vercel so Vite bakes `VITE_API_BASE_URL` into the static bundle.

*(Note: If you leave `VITE_API_BASE_URL` empty on Vercel, everything except Cloud Save/Load and live remote telemetry still works 100% client-side with `localStorage` autosave and ZIP/HTML/PHP export.)*

---

## 3. Lock Down CORS Once Live

Copy `.env.example` to `.env` on your laptop and set your exact Vercel domain(s) (Compose defaults `CORS_ORIGINS` to `https://portfolio.keth.website,https://*.vercel.app,http://localhost:*,http://127.0.0.1:*`):

```env
PORT=3001
CORS_ORIGINS=https://portfolio.keth.website,https://*.vercel.app,http://localhost:5173
```

Restart the stack to apply:

```powershell
npm run docker:up
```

---

## 4. Keep a Permanent Tunnel URL Across Restarts

1. `Dockerfile.tunnel` checks `/etc/cloudflared/config.yml` (mounted read-only from gitignored `./data/cloudflared`) first, routing **`https://portfolio-api.keth.website`** -> `http://api:3001`.
2. Alternatively, set `CLOUDFLARE_TUNNEL_TOKEN=...` in `.env` and remove `./data/cloudflared/config.yml` to authenticate via a Zero Trust token.
3. Run `npm run docker:tunnel` (or `npm run docker:up` once `config.yml` is present) to bring up both containers cleanly.
