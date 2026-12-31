# Roast & Ritual — Specialty Coffee Website (MERN)

Production-ready freelance deliverable for **Roast & Ritual Coffee Co.**, structured as a clean two-package MERN application with a complete **Professional Freelancer Client Handover Kit** in [`docs/handover/`](./docs/handover/).

- **Live Full-Stack App (Vercel):** https://roast-and-ritual-coffee-delta.vercel.app
- **API Health Check:** https://roast-and-ritual-coffee-delta.vercel.app/api/health
- **Repository:** https://github.com/DharneshBaala/samplecoffeewebsite

## Project Structure

```text
.
├── .github/workflows/deploy-pages.yml   # Automated frontend CI/CD to GitHub Pages
├── client/                              # React 19 + Vite frontend
├── server/                              # Express + Mongoose (MongoDB) REST API
├── docs/handover/                       # Complete client handover package (8 docs)
├── .env.example                         # Environment variable pointer
├── .gitignore                           # Blocks node_modules, dist, and real .env files
└── package.json                         # Convenience scripts
```

## Quick Start (Local Development)

### 1. Prerequisites
- Node.js `>= 18`
- MongoDB Atlas URI **or** local MongoDB server (optional for static preview)

### 2. Install dependencies
```bash
npm run install:all
```

### 3. Configure environment variables
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```
Update `server/.env` with your `MONGODB_URI` and a strong random `ADMIN_API_KEY`.

### 4. Seed the menu database
```bash
npm run seed
```

### 5. Run API and frontend in two terminals
```bash
npm run dev:server   # http://localhost:5000 (API + /api/health)
npm run dev:client   # http://localhost:5173 (React site)
```

> **Static Preview Mode:** If `VITE_API_URL` is left empty in `client/.env` (such as on GitHub Pages), the menu gracefully renders the synced seed dataset and the inquiry form reports preview mode clearly.

## API Endpoints

| Method | Endpoint | Auth | Purpose |
| ------ | -------- | ---- | ------- |
| `GET` | `/api/health` | Public | Health check & MongoDB connectivity |
| `GET` | `/api/menu` | Public | Menu items (supports `?category=Espresso`) |
| `POST` | `/api/inquiries` | Public (rate-limited) | Submit table/catering/wholesale inquiry |
| `GET` | `/api/inquiries` | `x-admin-api-key` header | Retrieve submitted inquiries |

## Client Handover Package

Start here when handing this project over to the client (and their future developers):

1. [`01-CLIENT-HANDOVER-GUIDE.md`](./docs/handover/01-CLIENT-HANDOVER-GUIDE.md) — Plain-English owner guide
2. [`02-CREDENTIALS-AND-OWNERSHIP.md`](./docs/handover/02-CREDENTIALS-AND-OWNERSHIP.md) — Accounts, billing ownership & safe secret sharing
3. [`03-ARCHITECTURE-AND-ENV.md`](./docs/handover/03-ARCHITECTURE-AND-ENV.md) — Technical reference for the next developer
4. [`04-DEPLOYMENT-AND-MAINTENANCE.md`](./docs/handover/04-DEPLOYMENT-AND-MAINTENANCE.md) — Hosting, DNS, SSL, backups & rollbacks
5. [`05-QA-PRELAUNCH-CHECKLIST.md`](./docs/handover/05-QA-PRELAUNCH-CHECKLIST.md) — Pre-launch & handover QA gate
6. [`06-SIGN-OFF-AND-INVOICE-TEMPLATE.md`](./docs/handover/06-SIGN-OFF-AND-INVOICE-TEMPLATE.md) — Acceptance certificate & warranty terms
7. [`07-HANDOVER-EMAIL-TEMPLATE.md`](./docs/handover/07-HANDOVER-EMAIL-TEMPLATE.md) — Copy-paste handover day email
8. [`08-REPO-TRANSFER-RUNBOOK.md`](./docs/handover/08-REPO-TRANSFER-RUNBOOK.md) — Exact steps to transfer GitHub, hosting, DB & domain

## License / Ownership

Prepared as a client-owned project deliverable. Upon final invoice settlement, all project IP and repository ownership transfer to **Roast & Ritual Coffee Co.** as outlined in the project agreement.
