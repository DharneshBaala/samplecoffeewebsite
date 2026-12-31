# 04 — Deployment, DNS & Maintenance Runbook

---

## Recommended Production Deployment (Full MERN)

| Component | Recommended Host | Why |
| --------- | ---------------- | --- |
| Frontend (`client/`) | **Vercel**, **Netlify**, or **GitHub Pages** | Global CDN, free SSL, instant preview URLs |
| Backend (`server/`) | **Render** or **Railway** | Simple Node/Express hosting with env vars & logs |
| Database | **MongoDB Atlas** | Managed backups, TLS encryption, easy scaling |

### Render / Railway Backend Settings
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`
- **Environment Variables:** Copy keys from `server/.env.example` (real production values).

### Vercel / Netlify Frontend Settings
- **Root Directory:** `client`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL=https://api.<client-domain>`

---

## Custom Domain & DNS Records Template

Add these records at the client's DNS provider (Cloudflare, Namecheap, GoDaddy, etc.):

| Type | Name / Host | Value / Target | Purpose |
| ---- | ----------- | -------------- | ------- |
| `A` | `@` | `<frontend-host-IP>` | Apex domain (`roastandritual.com`) |
| `CNAME` | `www` | `<frontend-host-cname>` | `www.roastandritual.com` redirect/alias |
| `CNAME` | `api` | `<backend-service>.onrender.com` | Express API subdomain (`api.roastandritual.com`) |

- Verify **SSL / HTTPS** shows valid certificate padlock on `@`, `www`, and `api`.
- Verify `CLIENT_ORIGIN` in the backend includes **both** `https://roastandritual.com` and `https://www.roastandritual.com`.
- After connecting a custom domain to GitHub Pages, set `VITE_BASE_PATH` to `/` in `.github/workflows/deploy-pages.yml`.

---

## Backups, Monitoring & Rollbacks

### Backups
- **Code:** Git history on GitHub (`main` branch). Tag every client release: `git tag -a v1.0.0 -m "Initial client handover" && git push origin v1.0.0`.
- **Database:** On MongoDB Atlas M0 (free), run periodic exports with `mongodump --uri="$MONGODB_URI" --out=./backup`. On M10+, enable automated daily cloud snapshots.

### Monitoring
- Set up a free **UptimeRobot** (or Better Stack) HTTP check every 5 minutes against:
  - `https://<client-domain>` (frontend)
  - `https://api.<client-domain>/api/health` (backend + database status)
- Send alerts directly to the client's email (and yours if on a retainer).

### Fast Rollback
- **Frontend:** In Vercel/Netlify/GitHub Actions, re-deploy the previous successful deployment (takes ~30 seconds).
- **Backend:** In Render/Railway, select the prior deploy and click **Rollback**.
- **Git revert:** `git revert <bad-commit-sha> && git push origin main`.
