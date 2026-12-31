# 05 — Pre-Launch & Handover QA Checklist

Run through every item **before** scheduling the handover call with the client.

## Functionality
- [ ] All navigation links, buttons, CTAs, and footer links work (no `#` dead links)
- [ ] Mobile hamburger menu opens, navigates smoothly, and closes after click
- [ ] Menu category tabs (`All`, `Espresso`, `Pour-Over`, `Pastries`, `Beans`) filter accurately
- [ ] Inquiry form validates empty/invalid inputs cleanly
- [ ] Inquiry submission hits live `POST /api/inquiries` and saves a record in MongoDB
- [ ] `GET /api/inquiries` returns `401` without key and returns JSON with `x-admin-api-key`
- [ ] Zero console errors or failed network requests (`4xx`/`5xx`) in DevTools

## Design & Responsiveness
- [ ] Verified on desktop (`1440px`), tablet (`768px`), and mobile (`375px`)
- [ ] Images load crisply with proper aspect ratios and descriptive `alt` text
- [ ] Typography and color contrast meet WCAG AA readability standards
- [ ] No placeholder `Lorem ipsum`, `TODO`, or test emails left in production

## SEO, Performance & Security
- [ ] `<title>`, `<meta name="description">`, Open Graph tags, and `favicon.svg` set
- [ ] HTTPS active with no mixed-content warnings
- [ ] `.env` files are **NOT** committed to Git (`git ls-files | grep .env` only shows `.env.example`)
- [ ] Production `CORS` allowlist restricted to the client's real domain(s)
- [ ] Rate limiting enabled on public form endpoint (`express-rate-limit`)
- [ ] Real random `ADMIN_API_KEY` configured (not the example placeholder!)
- [ ] `npm run build` completes with zero errors or missing assets

## Documentation & Handover Assets
- [ ] `README.md` accurately matches final deployed URLs and setup steps
- [ ] `01-CLIENT-HANDOVER-GUIDE.md` updated with real links
- [ ] `02-CREDENTIALS-AND-OWNERSHIP.md` inventory filled (without plain-text passwords)
- [ ] Loom / 5-minute walkthrough video recorded for the client
- [ ] Release tagged in Git (`v1.0.0`)
