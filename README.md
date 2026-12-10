# Genovity Website — Redesign Preview

A responsive, dependency-free redesign of the Genovity corporate website. This repository is a preview/development build; it does not modify the production website.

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
- Typeface direction: Akzidenz Light / Akzidenz Bold, with system fallbacks.
- Logo: `assets/genovity-mark.svg` is traced from the logo image supplied in the project; it is not the original vector master.
- Full design rules: `design-system/genovity/MASTER.md`.

## Design method
The redesign follows the UI/UX Pro Max catalog direction for B2B Service, Minimalism & Swiss Style, and Accessible & Ethical:
- Editorial hierarchy and disciplined grid.
- Clear capability discovery and product information.
- Navy/burgundy brand palette.
- Responsive layouts, keyboard-operable mobile navigation, visible focus and reduced-motion support.
- No fabricated product screenshots, team portraits, testimonials or certification marks.

The upstream UI/UX Pro Max files and bundled catalog data were inspected. Its local BM25 search script was not executed in the available environment.

## Content references
Content and terminology are grounded in Genovity's public pages:
- https://genovity.com/
- https://genovity.com/about-us/
- https://genovity.com/management-team/
- https://genovity.com/genovity-star-suite-products/
- https://genovity.com/appgen/
- https://genovity.com/PDF/Genovity-Profile-Overview-for-Website-version-1.0.pdf

Some long-form content has been condensed for the homepage. Product names and service descriptions should be reviewed by Genovity before launch.

## Known limitations / release gates
- Akzidenz webfont files are not included; system fallbacks render until licensed files are supplied.
- The SVG emblem is a trace of the supplied raster logo, not the source vector artwork.
- Official leadership portraits and approved product screenshots are not included. Text-led treatments are intentional, not substitutes represented as real assets.
- No visual browser QA, Lighthouse audit, screen-reader test or production deployment has been completed yet.
- Verify phone, address, email, product details, privacy/legal content, analytics and contact workflow before launch.
