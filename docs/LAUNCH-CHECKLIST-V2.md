# Genovity v2: putting the new site on the main domain

Written 13 December 2026. Facts as they stand today; every step below has a check you can run.

## What exists today

- **Live public site:** `genovity.com` and `www.genovity.com` are the **WordPress** site. Untouched by this project.
- **Cloudflare Pages project `genovity`:** production branch `main`, preview per branch.
  - Production URL: `https://genovity.pages.dev` (currently the old Next design).
  - Preview URL: `https://design-brand-v2.genovity.pages.dev` (the v2 design, branch `design/brand-v2`).
- **Build:** `npm run build` → static export to `out/`. No server, no database, no API keys. Cloudflare build command `npm run build`, output directory `out`.
- **Headers and redirects** ship inside the build: `public/_headers` (nosniff, referrer policy, frame deny, permissions policy, immutable caching for `/_next/static/*`) and `public/_redirects` (39 legacy `/service/*` rules + exact page mappings).
- **Forms:** no endpoint. The contact form validates and opens the visitor's mail client to `info@genovity.com`; nothing is stored.
- **External dependencies at runtime:** 32 images hotlinked from `images.unsplash.com`, and one link to `https://genovity.com/PDF/Genovity-Profile-Overview-for-Website-version-1.0.pdf` (served by the old WordPress host). No `wp-content` images remain in the build.
- **Preview-only header:** Cloudflare adds `x-robots-tag: noindex` on `*.pages.dev` previews. That is why Lighthouse reports "page is blocked from indexing" there; it does not apply to a custom domain.

## Order of operations

### 0. Before anything (no DNS yet)

1. Content decisions closed (King): Express Development Platforms and D2k2Ang descriptions, AppGen ship/hide, certification and partner claims, Star-CRM / Star-Framework naming, team names and titles, approval of the published telco article body.
2. Contact details verified by a human: `info@genovity.com` receives mail, `+202 38 25 18 49` and `0100 223 3513` answer.
3. Decide the form: keep the mailto fallback (no storage, no privacy change) or configure `NEXT_PUBLIC_FORM_ENDPOINT` and update the Privacy page to match.
   **Before any launch, whatever is decided:** the developer-facing note under the submit button ("Without a configured form endpoint, this form opens your email application. Nothing is submitted to or stored by this website.") and the "If no email application opened, copy the prepared enquiry" line must be replaced with client-facing copy. A visitor reading them concludes the site is unfinished. Main flagged this on 14 Dec; the King is deciding the receiving route (Cloudflare Email Routing, or a paid service) and nothing on the form changes until he answers.
4. Merge `design/brand-v2` into `main`; let Pages build production.
   - Check: `https://genovity.pages.dev/` shows the v2 design; every route returns 200; no console errors.
5. Re-run the redirect map against the new production build: every source path in `public/_redirects` returns 301 to the right target.
   - Check: `for p in $(cut -d' ' -f1 public/_redirects | grep -v '^#'); do curl -s -o /dev/null -w "%{http_code} $p\n" "https://genovity.pages.dev$p"; done`
6. Lighthouse on the production Pages URL, mobile: performance, accessibility, best practices at or above today's numbers (accessibility 100, best practices 100; performance 72-77 on the preview, LCP 5-6s before the hero work, see the numbers in the handover note).

### 1. Attach the domain (no traffic change yet)

7. In the Cloudflare Pages project, add custom domains `genovity.com` and `www.genovity.com`. Cloudflare issues the certificate. Nothing is served from them until DNS moves.
8. Copy the current DNS records for `genovity.com` to a text file and keep it: A/AAAA for the apex and `www`, MX, TXT (SPF/DKIM/DMARC), any verification TXT. **This file is the rollback.**
9. Lower TTL on the records that will change (apex A/AAAA, `www` CNAME) to 300 seconds, at least 24 hours before the switch.

### 2. The switch

10. Replace only the web records: apex → the Pages target Cloudflare shows (CNAME flattening at the apex), `www` → CNAME to the Pages hostname.
11. **Do not touch MX, SPF, DKIM or DMARC.** Email must not move with the site.
12. Watch the Pages deployment log while the first requests land.

### 3. Verify after the switch (in this order)

13. `curl -sI https://genovity.com/` → 200, served by Cloudflare, `content-type: text/html`.
14. `curl -sI https://www.genovity.com/` → 301 to `https://genovity.com/` (canonical host).
15. Certificate: both hosts show a valid certificate, no warning; check `https://genovity.com` and the `www` redirect in a browser with a clean profile.
16. The 39 legacy redirects return 301 to the right page **on the real domain**, not just on pages.dev.
17. `https://genovity.com/robots.txt` and `/sitemap.xml` are the new site's, and the sitemap lists `https://genovity.com/...` URLs.
18. Spot-check every page in a browser at 1440 and 390: no horizontal scroll, images load, the LinkedIn link opens the company page in a new tab.
19. Contact form: it opens a mail draft to `info@genovity.com` with the fields filled.
20. Send one test email to `info@genovity.com` from outside and confirm it arrives (proves MX untouched).

### 4. After the switch

21. Keep the WordPress host and its database running, unpointed, for at least 30 days. Do not delete anything.
22. Watch the old-site analytics and the Cloudflare 404s for a week; every 404 that was a real old URL becomes a line in `public/_redirects`.
23. Search Console: submit the new sitemap, watch coverage for a fortnight.
24. Update the LinkedIn company page website field and any directory listings that point at old URLs.

## What can break, and what it looks like

| Risk | Symptom | What to do |
| --- | --- | --- |
| Wrong record replaced | Email stops (MX moved) | Restore the MX rows from the saved file; mail queues at the sender for hours, so act fast |
| Old URLs 404 | Search traffic drops, 404 spike | Add the missing source path to `public/_redirects`, rebuild, redeploy |
| Unsplash blocks or changes | Images disappear across the site | Pre-launch fix: download the 32 images into `public/` (same treatment as the Star-Suite and hero images) |
| PDF link dies with WordPress | The company profile link 404s | Host the PDF under `public/` before the WordPress host is retired |
| Certificate not issued yet | Browser warning on the apex | Wait for the Pages certificate, keep the old records until it is active |
| Cached old HTML | Visitors see the WordPress site after the switch | Purge Cloudflare cache for the zone; TTL was lowered in step 9 |
| Preview `noindex` mistaken for a real block | Lighthouse SEO stays at 69 | Check `curl -sI https://genovity.com/` has no `x-robots-tag` after the switch |

## Rollback

1. Put the saved records back exactly as they were (apex A/AAAA, `www` CNAME). With TTL 300 the old site returns within five minutes.
2. Purge the Cloudflare cache for the zone.
3. Verify: `curl -sI https://genovity.com/` shows the WordPress server headers again, the homepage renders the WordPress site, and one old URL (e.g. a `/service/...` path) resolves on WordPress.
4. Nothing else has to be undone: the Pages project keeps its deployment, the WordPress database was never touched, and email was never moved.

## Who has to be in the room

- **DNS access for the zone** (today: not held by the agents; needed for steps 8-11 and the rollback).
- **WordPress admin** (for the old sitemap export and for confirming the old site stays reachable during the rollback window).
- **The King**: the content decisions in step 1, and the go for the switch itself.
