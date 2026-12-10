# Preview deployment checklist

Use this checklist for a preview deployment. Do not change production DNS or replace the current WordPress site until every applicable item is checked.

## Before building

- [ ] Supply both original Genovity logo assets and integrate the dark/light variants.
- [ ] Confirm current team names and titles; publish no unverified biographies or portraits.
- [ ] Verify the public contact email and both telephone numbers with Genovity.
- [ ] Retrieve the original 2023 telco billing article and approve its migration copy.
- [ ] Confirm remaining legacy product, blog and individual-profile source slugs; update docs/REDIRECTS.md.
- [ ] Generate and commit package-lock.json with the selected Node/npm toolchain.

## Build and review

- [ ] npm install
- [ ] npm run lint
- [ ] npm run build
- [ ] npm run verify:static
- [ ] Confirm the out/ directory contains all intended routes, 404.html, sitemap.xml, robots.txt, _headers and _redirects.
- [ ] Test all navigation and internal links.
- [ ] Test 360px, 375px, 768px, 1024px and 1440px layouts.
- [ ] Test keyboard-only navigation, focus visibility, mobile menu and FAQ accordion.
- [ ] Test the mailto fallback and, if configured, the production form endpoint.
- [ ] Test every implemented redirect on the preview domain.
- [ ] Run Lighthouse on the home and services pages; record actual scores, not estimates.

## Launch

- [ ] Review the preview deployment with the content owner.
- [ ] Configure HTTPS, apex canonical host and www redirect at the hosting edge.
- [ ] Confirm Cloudflare Pages build command npm run build and output directory out.
- [ ] Publish only after logo, article migration, URL inventory and QA gates are complete.
