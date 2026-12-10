# Legacy URL redirects

**Status: not yet safe to publish.**

The production migration requires a complete inventory of the old WordPress URLs before any path-level redirects are authored. The former sitemap URL, `https://genovity.com/sitemap_index.xml`, could not be retrieved during this implementation because the live host returned an anti-bot challenge / inaccessible response to the available fetchers. The sitemap inventory and the 32 legacy service/demo URL mappings from the original migration brief must be reconciled against the actual live URL list before deployment.

## Redirect policy

- Canonical host: `https://genovity.com` (apex, HTTPS).
- Canonical path style: trailing slash.
- Enforce HTTP → HTTPS and www → apex at the hosting / edge layer.
- Redirect each verified old URL directly to its final destination; do not create chains.
- Do not redirect retired or unapproved sections to unrelated pages.
- `/careers/`, `/case-studies/`, `/pricing/` and `/ar/` remain 404 unless Genovity explicitly approves replacement content.
- Do not implement WordPress redirects inside the new Next.js static export.

## Required before launch

1. Export the full old sitemap and crawl the live WordPress site for canonical URLs.
2. Reconcile all old page, post, service and demo URLs with the new route inventory.
3. Confirm each destination with the content owner.
4. Add one-hop 301 rules to the selected hosting / edge configuration.
5. Test every source URL for the expected status and final destination; verify no loops, chains or redirect-to-404 cases.
6. Keep a dated copy of the source URL inventory and test results with this document.

No guessed path mappings are included in this file. This is intentional: an invented redirect map can silently discard search visibility and visitor journeys.
