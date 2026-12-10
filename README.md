# Genovity Website — Redesign Preview

A responsive, dependency-free corporate website redesign. This repository is a preview/development build; it does not modify the production website.

## Run locally

```powershell
cd "C:\Users\Rafeek Sobhy\Downloads\Genovity-Website-Source\genovity-website"
git pull origin main
python -m http.server 8080
```

Open http://localhost:8080.

## Brand
- Navy: `#062345`
- Burgundy: `#80283A`
- Typeface direction: Akzidenz Light / Akzidenz Bold, with Helvetica/Arial fallbacks.
- Logo: `assets/genovity-mark.svg` is a trace based on the logo image supplied for the project, not the original vector master.
- Full design rules: `design-system/genovity/MASTER.md`.

## Design approach
The homepage uses a restrained editorial / Swiss-inspired B2B layout:
- White canvas, disciplined typography and whitespace.
- Navy as the primary brand field and burgundy as a focused accent.
- Simple service and leadership lists rather than repetitive cards.
- Typographic product panels rather than fabricated product screenshots.
- No invented testimonials, certifications, partner marks or executive portraits.
- Responsive navigation, keyboard support, visible focus and reduced-motion support.

The upstream UI/UX Pro Max instructions and relevant catalog datasets were inspected. Its local BM25 CLI search was not executable in the available environment; no claim is made that the CLI search ran.

## Content references
- https://genovity.com/
- https://genovity.com/about-us/
- https://genovity.com/management-team/
- https://genovity.com/genovity-star-suite-products/
- https://genovity.com/appgen/
- https://genovity.com/PDF/Genovity-Profile-Overview-for-Website-version-1.0.pdf

Some long-form content has been condensed for the homepage. Product details, leadership titles and contact information should be approved by Genovity before production.

## Outstanding production requirements
- Official vector logo master; current SVG is a trace.
- Licensed Akzidenz webfont files.
- Approved product screenshots and executive portraits if desired.
- Browser visual QA at desktop/tablet/mobile widths.
- Lighthouse, accessibility, screen-reader and cross-browser testing.
- Final review of every claim, contact detail, privacy/legal content, analytics and inquiry workflow.
- Production deployment is not included.
