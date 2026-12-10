# Genovity corporate website

A new Next.js App Router application for the Genovity corporate website. The project is configured for static export and is not connected to production hosting, DNS, or the live WordPress site.

## Requirements

- Node.js 20.9 or newer
- npm

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:3000.

## Static production build

```bash
npm run build
```

The static export is written to `out/`. The build uses Next.js static export mode (`output: "export"`) and the Next Image component is configured for static export.

## Cloudflare Pages

- Framework preset: **Next.js (Static HTML Export)** or **None** if the preset attempts to add a server runtime.
- Build command: `npm run build`
- Build output directory: `out`
- Environment secrets: none required for static pages.
- If a form endpoint is configured later, set `NEXT_PUBLIC_FORM_ENDPOINT` to its public endpoint. Do not put secret keys in a `NEXT_PUBLIC_` variable.

Do not deploy until the form endpoint, privacy disclosures, original logo assets, content approvals, redirects, and the full definition-of-done checks are complete.

## Analytics

No analytics or tracking scripts are shipped. If analytics is added later, it must be cookieless or introduced only behind an appropriate consent mechanism.

## Brand and content constraints

The fixed Genovity brand palette and typography are documented in `docs/DESIGN.md`. The UI/UX Pro Max raw output is preserved in `docs/design-system-output.md`; the client brief takes precedence over generic recommendations. Open content and launch decisions are tracked in `docs/CONTENT-TODO.md`.

## Current implementation status

The repository is in the foundation phase: Next.js configuration, global tokens, the application layout, a responsive navigation shell, footer, and the initial home hero are present. This is not a finished site. Route content, service/product detail pages, the contact form, privacy policy, blog migration, redirects, sitemap, robots file, and complete accessibility/performance validation remain to be implemented and verified.
