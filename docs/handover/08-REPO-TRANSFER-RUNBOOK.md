# 08 — Practical Transfer Runbook (GitHub, Hosting, DB & Domain)

Exact step-by-step commands & dashboard actions to hand over a MERN project cleanly.

---

## Step 1: Tag the Handover Release in Git

```bash
git status
git tag -a v1.0.0 -m "Initial client handover release"
git push origin main --tags
```

Verify no secrets ever entered Git history:
```bash
git ls-files | findstr /I "\.env"
# Expected output: ONLY .env.example files!
```

---

## Step 2: Transfer the GitHub Repository

1. Ask the client for their GitHub username or Organization name.
2. In your GitHub repo: **Settings → General → Danger Zone → Transfer ownership**.
3. Enter the repo name and the client's GitHub username/org.
4. Client accepts the transfer email from GitHub.
5. **All stars, commits, tags, issues, and GitHub Actions workflows move automatically!**
6. GitHub redirects the old URL to the new one, so update your local remote if continuing work:
   ```bash
   git remote set-url origin https://github.com/<client-org>/<repo-name>.git
   ```

> **Note:** On free GitHub Pages, if the client switches the repo to **Private**, Pages requires GitHub Pro/Team (or switching the frontend host to Vercel/Netlify free tier).

---

## Step 3: Transfer Frontend & Backend Hosting

- **Vercel:** Project → **Settings → General → Transfer** (moves directly to the client's Vercel Team/Account).
- **Netlify:** Site → **Site configuration → Transfer site** (to client's Netlify team).
- **Render / Railway:** Either reconnect the newly transferred GitHub repo inside the client's own Render/Railway account, paste the env vars on the handover call, and trigger a fresh deploy (takes ~5 minutes).

---

## Step 4: Transfer MongoDB Atlas Database

MongoDB Atlas does not have a single "transfer cluster" button between personal accounts. Pick one clean method:

- **Option A (Recommended — easiest):** Invite the client's email to the Atlas **Organization** as **Organization Owner**, update Billing to their card, wait for them to verify access, then remove yourself.
- **Option B (Fresh cluster under client account):** Export from your cluster and import into theirs:
  ```bash
  mongodump --uri="<OLD_MONGODB_URI>" --out=./mongo-backup
  mongorestore --uri="<CLIENT_MONGODB_URI>" ./mongo-backup
  ```
  Then update `MONGODB_URI` in the backend host, delete `./mongo-backup` from your laptop, and confirm `/api/health` returns `"database": "connected"`.

---

## Step 5: Domain & Final Security Cleanup

- Confirm the domain registrar (`Namecheap`, `Cloudflare`, `GoDaddy`, etc.) is in the **client's account** with auto-renew enabled.
- Rotate `MONGODB_URI` database password and `ADMIN_API_KEY` together with the client.
- Remove your freelancer collaborator access (unless retained).
- Delete any local `.env` files or database dumps from your computer once the 30-day warranty closes (or keep strictly encrypted if on retainer).
