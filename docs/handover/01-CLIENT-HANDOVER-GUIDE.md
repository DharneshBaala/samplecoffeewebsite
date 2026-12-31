# 01 — Client Handover Guide (Plain English)

> **Audience:** The business owner / non-technical client.  
> **Goal:** Make them feel confident, supported, and completely in control of their new website without drowning them in jargon.

---

## Welcome to Your New Website

Your website for **Roast & Ritual Coffee Co.** is live, mobile-friendly, and connected to a secure backend system ready to collect table reservations, catering inquiries, and wholesale requests.

### Quick Links

| Resource | URL | Purpose |
| -------- | --- | ------- |
| **Live Website** | `https://roast-and-ritual-coffee-delta.vercel.app` | Public site your customers visit |
| **API Health Check** | `https://roast-and-ritual-coffee-delta.vercel.app/api/health` | Shows `ok` when backend & database are connected |
| **Source Code (GitHub)** | `https://github.com/DharneshBaala/samplecoffeewebsite` | Master copy of your website code |
| **Frontend Hosting** | Vercel / Netlify / GitHub Pages Dashboard | Controls live site deployments & domain |
| **Backend Hosting** | Render / Railway Dashboard | Runs your contact form & menu API |
| **Database** | MongoDB Atlas Dashboard | Safely stores menu items & customer inquiries |

*(Fill in the exact client URLs right before sending this document.)*

---

## What You Own

As agreed, **100% of your website belongs to you**:

1. **Domain name** (e.g., `roastandritual.com`) — registered under your business email and card.
2. **Source code** — full repository in your GitHub account.
3. **Hosting & database accounts** — billed directly to you so your site never depends on a freelancer's personal card.
4. **Images, brand assets & copy** — ready for future marketing or redesigns.

---

## How Common Updates Work

| What you want to change | How it's done |
| ----------------------- | ------------- |
| **Hours, address, or phone number** | Edit `client/src/components/Footer.jsx` and `Hero.jsx` in GitHub — changes go live automatically in ~1 minute. |
| **Menu items or prices** | Update your MongoDB `menuitems` collection (or `server/src/seed.js` for static preview). |
| **Check submitted inquiries** | Call `GET /api/inquiries` with your private admin key, or view the `inquiries` collection in MongoDB Atlas. |
| **Major new feature** | Share your GitHub repo link with any MERN developer (or reach back out to me under a new quote/retainer). |

---

## Your Monthly Running Costs (Typical Free / Starter Tier)

| Service | Free Tier | Typical Paid Upgrade |
| ------- | --------- | -------------------- |
| Domain Name | — | ~$10–$15 / year |
| Frontend Hosting (Vercel / Netlify / GH Pages) | $0 / mo | ~$20 / mo (high traffic) |
| Backend API (Render / Railway) | $0 (sleeps when idle) | ~$5–$7 / mo (always-on) |
| Database (MongoDB Atlas M0) | $0 / mo (512 MB) | ~$9–$25 / mo (automated backups) |

> **Tip:** Enable billing alerts on any paid plan and keep auto-renew turned **ON** for your domain name so the website never goes offline by accident.

---

## Post-Launch Support Window

- **Bug-Fix Warranty:** **30 days** from handover sign-off for any issues matching the original agreed scope.
- **Not covered under warranty:** New pages/features, third-party outages, or edits made after handover by another developer.
- **Support Contact:** `<Your Name>` — `<your-email@domain.com>` — `<response window, e.g. Mon–Fri, 24–48 hrs>`
