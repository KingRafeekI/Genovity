# Legacy URL redirects

**Status:** 32 approved legacy `/service/` demo redirects, four additional exact page redirects and a legacy team-profile wildcard are implemented in `public/_redirects`. Full WordPress migration sign-off is still pending the original sitemap/crawl.

## Implemented exact redirects

The following 32 `/service/` source paths are mapped exactly as specified in the migration brief:

| Legacy source | Destination |
|---|---|
| `/service/` | `/services/` |
| `/service/digital-marketing/` | `/services/` |
| `/service/content-marketing/` | `/services/` |
| `/service/seo-marketing/` | `/services/` |
| `/service/chart-management/` | `/services/` |
| `/service/seo-optimization/` | `/services/` |
| `/service/market-research/` | `/services/` |
| `/service/business-growth/` | `/services/` |
| `/service/leadership-work/` | `/services/` |
| `/service/startup-business/` | `/services/` |
| `/service/success-fullfill/` | `/services/` |
| `/service/social-media-marketing/` | `/services/` |
| `/service/search-engine-optimization/` | `/services/` |
| `/service/ppc-advertising/` | `/services/` |
| `/service/user-lifecycle-management/` | `/services/telecom-and-billing/` |
| `/service/compliance-and-auditing/` | `/services/banking-technology/` |
| `/service/integration-capabilities/` | `/services/banking-technology/` |
| `/service/core-banking-systems/` | `/services/banking-technology/` |
| `/service/payment-solutions/` | `/services/banking-technology/` |
| `/service/digital-banking/` | `/services/banking-technology/` |
| `/service/banking-technology-consulting-value-proposition/` | `/services/banking-technology/` |
| `/service/customer-relationship-management-crm/` | `/services/banking-technology/` |
| `/service/on-track-expert-services-for-telco-industry/` | `/services/telecom-and-billing/` |
| `/service/star-suite-products-for-telco-industry/` | `/products/star-suite/` |
| `/service/reporting/` | `/products/star-suite/` |
| `/service/scalability-and-flexibility/` | `/services/offshore-software-development/` |
| `/service/automation-and-orchestration/` | `/services/offshore-software-development/` |
| `/service/apps-development/` | `/services/offshore-software-development/` |
| `/service/web-development/` | `/services/offshore-software-development/` |
| `/service/retesting/` | `/services/software-testing-and-qc/` |
| `/service/egypt-advantages-outsourcing-readiness/` | `/about/#cairo` |
| `/service/reduce-development-costs-with-star-framework/` | `/products/` |

Additional exact page redirects:

| Legacy source | Destination |
|---|---|
| `/about-us/` | `/about/` |
| `/management-team/` | `/team/` |
| `/team/*` (individual legacy team profiles) | `/team/` |
| `/compnay-profile/` | `/contact/` |
| `/privacy-policy/` | `/privacy/` |

The Cairo redirect target uses the `#cairo` anchor on the About page.

## Paths intentionally remaining 404

These paths were specified as unavailable and must not be redirected to invented content:

- `/careers/`
- `/case-studies/`
- `/pricing/`
- `/ar/`

## Remaining sitemap-dependent mappings

The original migration brief also calls for redirects for the Star-Suite product page, Express Development Platforms, D2k2Ang, AppGen, the old blog posts, five individual team profiles, and the old banking / telco / offshore / testing / support / implementation / localization / offshore-centre-management pages.

Their exact source slugs must be confirmed from the live WordPress sitemap or crawl before adding rules. The live `https://genovity.com/sitemap_index.xml` endpoint returned an anti-bot challenge / was inaccessible to the available fetchers during this implementation. Do not guess source slugs.

## Host and path policy

- Canonical host: `https://genovity.com` (apex, HTTPS).
- Canonical path style: trailing slash.
- Enforce HTTP → HTTPS and www → apex at the hosting / edge layer.
- Every legacy path must redirect directly to its final destination (one hop; no chains).
- These path rules are stored in Cloudflare Pages `public/_redirects`; host-level canonicalization must be configured separately in the Cloudflare dashboard.
- Test all source URLs against the deployed preview and confirm the expected status and final destination before switching production traffic.
