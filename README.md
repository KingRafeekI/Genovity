# Genovity corporate website

A Next.js App Router corporate website for Genovity, configured for static export. This repository is separate from the current WordPress production site; it does not change production hosting or DNS.

## Requirements

- Node.js 20.9 or newer (CI currently uses Node.js 22)
- npm

## One-click local preview (Windows)

1. Clone the repository once, or synchronize your existing clean local clone.
2. Double-click `START-GENOVITY-PREVIEW.cmd` in the project folder.
3. The launcher syncs the latest `main` branch, checks dependencies, starts the Next.js development server and opens http://localhost:3000.
4. Keep the separate server window open while previewing. Close it or press Ctrl+C in that window to stop.

The launcher uses a safe fast-forward pull; if the local folder has uncommitted changes or diverged history, it stops rather than overwriting local work.

To run manually:

```bash
npm ci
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

A GitHub Actions workflow runs on pushes and pull requests to `main`. The latest verified run passed `npm ci`, ESLint, `next build` and `verify:static` (24 required export files found). A generated `package-lock.json` is committed. CI uses `npm ci` on Node.js 22 for reproducible installs. The `verify:static` command checks the exported routes, metadata files, redirects, headers and both logo assets.

## Brand and content constraints

- Fixed colours and typography are documented in `docs/DESIGN.md`.
- Reviewed UI/UX Pro Max recommendations and rejected conflicts are recorded in `docs/design-system-output.md`; the client brief takes precedence over generic recommendations.
- The header and footer now use the official horizontal dark/light logo variants extracted as vector artwork from the supplied Genovity Brand Guide. See `docs/BRAND-ASSETS.md`.
- Content approvals and launch dependencies are tracked in `docs/CONTENT-TODO.md`.
- The 32 approved legacy `/service/` demo redirects, four additional exact page redirects and the team-profile wildcard are in `public/_redirects`; remaining old WordPress paths are tracked in `docs/REDIRECTS.md`.

## Current implementation

Implemented routes include the homepage, service index and eight service detail routes, product index and Star-Suite detail, About, Team, Contact, Privacy, Blog archive, and a custom 404. Service descriptions are maintained in typed content modules. The FAQ accordion permits one open item at a time and supports keyboard interaction.

## Production status

The project is **not yet cleared for production launch**. The verified archived blog body, remaining sitemap-dependent old-site URL redirects, package lockfile and manual browser/accessibility/performance validation remain launch gates. Do not replace the current WordPress site or change DNS until those items are closed and a preview deployment is accepted.
