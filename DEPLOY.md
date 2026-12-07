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

### Expose an HTTPS URL for Vercel (Free Cloudflare Tunnel)

Browsers block HTTPS pages (Vercel) from calling `http://localhost` or plain `http://` IPs across networks. Start the optional `tunnel` profile (with adaptive host port selection) to get a free HTTPS URL pointing to your container:

```powershell
npm run docker:tunnel
docker logs keth-portfolio-tunnel
```

Look for a line containing `https://<random>.trycloudflare.com` in the logs. That is your public backend URL while your laptop is online.

---

## 2. Deploy the Frontend to Vercel

1. Push your repo to GitHub (`git push`) or deploy directly via Vercel CLI (`npx vercel --prod`).
2. Vercel automatically reads `vercel.json`:
   - **Build Command**: `npm run build:templates && npm run build`
   - **Output Directory**: `dist`
   - **Root Redirect**: `/` → `/getting-started.html`
3. In **Vercel Project Settings → Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://<your-tunnel-domain>.trycloudflare.com` (no trailing slash)
4. Trigger a redeploy on Vercel so Vite bakes `VITE_API_BASE_URL` into the static bundle.

*(Note: If you leave `VITE_API_BASE_URL` empty on Vercel, everything except Cloud Save/Load still works 100% client-side with `localStorage` autosave and ZIP/HTML/PHP export.)*

---

## 3. Lock Down CORS Once Live

Copy `.env.example` to `.env` on your laptop and set your exact Vercel domain(s):

```env
PORT=3001
CORS_ORIGINS=https://your-project.vercel.app,https://*.vercel.app,http://localhost:5173
```

Restart the API container to apply:

```powershell
docker compose up -d
```

---

## 4. Optional: Keep a Permanent Tunnel URL Across Restarts

Quick `trycloudflare.com` URLs change each time the tunnel container is recreated. For a permanent free subdomain/hostname:

1. Create a free tunnel in the **Cloudflare Zero Trust → Networks → Tunnels** dashboard pointing HTTP traffic to `http://api:3001`.
2. Add `CLOUDFLARE_TUNNEL_TOKEN=...` to `.env`.
3. In `docker-compose.yml`, change the `tunnel` service's `command:` line to:
   ```yaml
   command: tunnel --no-autoupdate run --token ${CLOUDFLARE_TUNNEL_TOKEN}
   ```
4. Recreate the stack: `docker compose --profile tunnel up -d`.
