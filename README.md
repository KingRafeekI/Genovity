# Genovity corporate website

A Next.js App Router corporate website for Genovity, configured for static export. This repository is separate from the current WordPress production site; it does not change production hosting or DNS.

## Requirements

- Node.js 20.9 or newer (CI currently uses Node.js 22)
- npm

## Install and run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production static export

```bash
npm run lint
npm run build
npm run verify:static
```

The static export is written to `out/`. The application uses Next.js static export mode (`output: "export"`), trailing-slash routes and unoptimized Next Image configuration for static hosting.

## Cloudflare Pages

- Framework preset: **None** or **Next.js (Static HTML Export)** if it does not add a server runtime.
- Build command: `npm run build`
- Build output directory: `out`
- Node version: 22
- Optional environment variable: `NEXT_PUBLIC_FORM_ENDPOINT`. Configure only after the receiving service and privacy disclosures are approved. Do not put secret keys in a `NEXT_PUBLIC_` variable.

The current contact form has a no-backend fallback: it validates the fields and prepares an email to `info@genovity.com` in the visitor's email application. It does not store enquiry data on the website.

## Quality checks

A GitHub Actions workflow is configured to run ESLint and the static production build for pushes and pull requests to `main`. The repository currently does not include a generated `package-lock.json`; create and commit one with the intended Node/npm toolchain before treating dependency installation as reproducible. CI currently uses `npm install` until that lockfile is committed. The `verify:static` command checks the exported routes, metadata files, redirects, headers and both logo assets.

## Brand and content constraints

- Fixed colours and typography are documented in `docs/DESIGN.md`.
- The UI/UX Pro Max raw output is preserved in `docs/design-system-output.md`; the client brief takes precedence over generic recommendations.
- The header and footer now use the official horizontal dark/light logo variants extracted as vector artwork from the supplied Genovity Brand Guide. See `public/brand/README.md`.
- Content approvals and launch dependencies are tracked in `docs/CONTENT-TODO.md`.
- The 32 approved legacy `/service/` demo redirects and four additional exact page redirects are in `public/_redirects`; remaining old WordPress paths are tracked in `docs/REDIRECTS.md`.

## Current implementation

Implemented routes include the homepage, service index and eight service detail routes, product index and Star-Suite detail, About, Team, Contact, Privacy, Blog archive, and a custom 404. Service descriptions are maintained in typed content modules. The FAQ accordion permits one open item at a time and supports keyboard interaction.

## Production status

The project is **not yet cleared for production launch**. The verified archived blog body, remaining sitemap-dependent old-site URL redirects, package lockfile and manual browser/accessibility/performance validation remain launch gates. Do not replace the current WordPress site or change DNS until those items are closed and a preview deployment is accepted.
