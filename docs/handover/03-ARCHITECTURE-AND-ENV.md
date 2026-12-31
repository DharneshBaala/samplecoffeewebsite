# 03 — Technical Architecture & Environment Variables

> **Audience:** Future developers maintaining or extending this MERN codebase.

---

## High-Level Architecture

```mermaid
flowchart LR
    User["Customer Browser"] -->|HTTPS| FE["Frontend (React + Vite)\nGitHub Pages / Vercel / Netlify"]
    FE -->|REST JSON /api/*| API["Backend API (Node + Express)\nRender / Railway"]
    API -->|Mongoose ODM| DB["MongoDB Atlas\n(menuitems, inquiries)"]
    GH["GitHub Repository\n(main branch)"] -->|CI/CD Auto-Deploy| FE
    GH -->|Auto-Deploy on Push| API
```

## Tech Stack

| Layer | Technology | Entry Point |
| ----- | ---------- | ----------- |
| Frontend | React 19, Vite 6, vanilla CSS custom properties | `client/src/App.jsx` |
| Backend | Node.js (ESM), Express 4, Helmet, CORS, Rate Limit | `server/src/server.js` |
| Database | MongoDB + Mongoose 9 | `server/src/config/db.js` |
| CI/CD | GitHub Actions (Pages) / platform Git integration | `.github/workflows/deploy-pages.yml` |

---

## Environment Variables Matrix

### Backend (`server/.env` → configured in Render / Railway dashboard)

| Variable | Required | Example | Purpose |
| -------- | -------- | ------- | ------- |
| `PORT` | No (auto) | `5000` | Port Express listens on (auto-injected in prod) |
| `NODE_ENV` | Yes | `production` | Runtime mode |
| `MONGODB_URI` | Yes | `mongodb+srv://...` | MongoDB Atlas connection string |
| `CLIENT_ORIGIN` | Yes | `https://roastandritual.com,https://www.roastandritual.com` | Comma-separated CORS allowlist |
| `ADMIN_API_KEY` | Yes | `<48-hex-char secret>` | Required in `x-admin-api-key` header for `GET /api/inquiries` |

### Frontend (`client/.env` → configured in Vercel / Netlify / GH Actions Variables)

| Variable | Required | Example | Purpose |
| -------- | -------- | ------- | ------- |
| `VITE_API_URL` | Optional | `https://api.roastandritual.com` | Base URL for API calls. Empty = static preview mode |
| `VITE_BASE_PATH` | Optional | `/repo-name/` | Subpath for GitHub Pages; `/` for custom domains |

> **Security Reminder:** Every `VITE_*` variable is compiled into public browser JavaScript. **Never** put `MONGODB_URI` or `ADMIN_API_KEY` in `client/.env`.

---

## Database Collections

1. **`menuitems`** (`server/src/models/MenuItem.js`)
   - `name`, `category` (`Espresso | Pour-Over | Pastries | Beans`), `description`, `tastingNotes[]`, `price`, `featured`, `available`, timestamps.
   - Seeded idempotently with `npm --prefix server run seed`.
2. **`inquiries`** (`server/src/models/Inquiry.js`)
   - `name`, `email`, `inquiryType`, `preferredDate`, `guests`, `message`, `status` (`new | contacted | closed`), timestamps.
   - Public `POST /api/inquiries` is rate-limited to **20 requests / 15 min per IP**.

## Verification Commands

```bash
# Confirm API & DB health
curl https://api.<your-domain>/api/health

# Fetch menu JSON
curl https://api.<your-domain>/api/menu

# Confirm admin endpoint rejects unauthenticated requests (expects 401)
curl -i https://api.<your-domain>/api/inquiries

# Fetch inquiries as owner
curl -H "x-admin-api-key: <ADMIN_API_KEY>" https://api.<your-domain>/api/inquiries
```
