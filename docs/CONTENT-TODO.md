# Content and launch decisions

This list distinguishes implemented fallbacks from decisions or source assets that are still required for a fully approved production launch.

## Required assets and approvals

- **Original Genovity logo files are still missing.** Supply the two original 607×160 logo files (dark-background and light-background versions). Place them in `public/brand/` using the filenames documented in `public/brand/README.md`. The header and footer currently use a clearly temporary text lockup. Do not use `assets/genovity-mark.svg` as a substitute; it is not approved as the original master.
- Supply real team portraits and written consent if portraits are wanted.
- Confirm the five published team names and their current titles. The public Team page intentionally avoids unverified individual profiles.
- Confirm the exact current copy and source URL for the existing blog post “Telco Billing System Implementation Methodology” dated 27 July 2023. The blog archive page lists the article but does not invent or republish its body.
- Confirm whether the product names Express Development Platforms and D2k2Ang have approved public descriptions. Their names are listed without invented feature claims.
- Decide whether AppGen should ship. It remains excluded from navigation and pages.
- Confirm whether any certification, membership or partner claims can be documented. No such claims are published.
- Confirm whether old product names Star-CRM and Star-Framework refer to current products. No feature pages are created for them.
- Approve a static map visual for the About page if one is required; no tracking map embed is included.

## Contact and privacy

- The existing public Genovity website currently publishes `info@genovity.com`; the new site uses it for direct email links and the no-backend mailto fallback.
- A production form endpoint is optional. Without `NEXT_PUBLIC_FORM_ENDPOINT`, the enquiry form validates the fields and opens the visitor's email application; the website does not submit or store the enquiry.
- If an online endpoint is configured, confirm the receiving service, information collected, access, storage location, retention period and access/deletion process. Update the Privacy page to match the actual implementation before enabling it.
- Test the email address and both telephone numbers with the business owner before launch.

## Migration and launch

- Retrieve and export the complete old WordPress sitemap. The live sitemap endpoint could not be retrieved during this implementation because the live host challenged or blocked automated access.
- Test the 32 approved legacy `/service/` demo redirects and four additional exact page redirects already in `public/_redirects`; add the remaining sitemap-dependent product, blog and individual team profile redirects only after confirming their exact source slugs.
- Run the repository CI workflow and verify lint + static production build.
- Generate and commit `package-lock.json` from the intended Node/npm toolchain, then switch CI to `npm ci`.
- Complete responsive, keyboard, contrast, broken-link and Lighthouse checks on the generated static export.
- Confirm Cloudflare Pages project settings and test the deployment on a preview domain before changing production hosting or DNS.
