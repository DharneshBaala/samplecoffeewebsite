# 02 — Credentials, Accounts & Ownership Guide

> **Golden Rule of Freelance Handover:**  
> **NEVER** email or WhatsApp raw passwords, `.env` files, MongoDB URIs, or API keys in plain text.

---

## How Professionals Handle Accounts (Best → Worst Practice)

1. **Best Practice (Do this on every future project):**  
   Have the **client create the accounts** (Domain Registrar, GitHub, Vercel/Render, MongoDB Atlas) using their own email & payment method, and invite your freelancer email as a **Collaborator / Admin**.  
   - At handover: they simply **remove your access** (or downgrade you to read-only if you're on retainer). Zero messy transfers!

2. **Second Best (When you already built it in your account):**  
   Transfer ownership directly to the client's account (see [`08-REPO-TRANSFER-RUNBOOK.md`](./08-REPO-TRANSFER-RUNBOOK.md)), then **rotate every secret** (`MONGODB_URI` password, `ADMIN_API_KEY`, hosting tokens) right after transfer so the client knows *only they* hold the active keys.

3. **Never Do This:**
   - Hosting a paying client's database on your personal free account forever.
   - Keeping the client's domain registered under your name.
   - Sending `.env` screenshots over WhatsApp or Telegram.
   - Reusing the same database password across multiple clients.

---

## How to Share Secrets Safely

Use **one** of these methods when delivering environment variables or initial logins:

- **1Password / Bitwarden Shared Vault** (recommended for ongoing retainers)
- **One-Time Secret Link** (e.g., Bitwarden Send or onetimesecret.com with expiration + passphrase sent over a separate channel)
- **Direct entry inside the hosting dashboard** on a live handover Zoom/Meet call while sharing screens

---

## Account & Ownership Inventory Template

Complete this table (without raw passwords!) and store it in the client's password manager:

| Service | Account Owner Email | Plan / Billing | What It Controls | Freelancer Removed? |
| ------- | ------------------- | -------------- | ---------------- | ------------------- |
| Domain Registrar (e.g., Namecheap / Cloudflare) | `owner@clientdomain.com` | Yearly auto-renew | DNS & domain name | `[ ] Yes` |
| GitHub | `owner@clientdomain.com` | Free / Team | Source code & CI/CD | `[ ] Yes` |
| Frontend Host (Vercel / Netlify / GH Pages) | `owner@clientdomain.com` | Free / Pro | React production site | `[ ] Yes` |
| Backend Host (Render / Railway) | `owner@clientdomain.com` | Free / Starter | Express API server | `[ ] Yes` |
| Database (MongoDB Atlas) | `owner@clientdomain.com` | M0 / M10 | Menu & inquiry records | `[ ] Yes` |
| Error / Uptime Monitor (UptimeRobot / Sentry) | `owner@clientdomain.com` | Free | Down-alerts to owner email | `[ ] Yes` |
| Business Email / SMTP (if added later) | `owner@clientdomain.com` | Paid | Outbound inquiry emails | `[ ] Yes` |

## Secret Rotation Checklist (Right After Handover)

- [ ] MongoDB Atlas database user password rotated and updated in backend host env vars
- [ ] `ADMIN_API_KEY` regenerated (`node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`)
- [ ] Any temporary GitHub personal access tokens or deploy keys revoked
- [ ] Freelancer invited access removed (unless signed onto a monthly maintenance retainer)
- [ ] Client verified 2FA (two-factor authentication) is enabled on Domain, GitHub, and Cloud hosts
