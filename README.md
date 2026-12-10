# Genovity Website — New Build

A responsive, dependency-free website foundation built from scratch using publicly indexed Genovity website content and the company's established brand direction.

## Run locally
Open `index.html` in a browser. For a local development server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Brand system
- Navy: `#062345`
- Burgundy: `#80283A`
- Display and body: Akzidenz Light / Akzidenz Bold family first, with system fallbacks. Licensed webfont files are not currently in the repository.
- Logo emblem: assets/genovity-mark.svg, traced from the original Genovity logo image supplied by the company contact in this project. The original supplied image remains the visual source of truth; verify the trace against the master artwork before production.
- Design system: design-system/genovity/MASTER.md.

## UI/UX approach
The design applies the UI UX Pro Max methodology at the design-decision level:
- B2B software/services positioning and clear service discovery.
- Editorial, high-contrast corporate layout with restrained geometric visual language.
- Consistent spacing, typography hierarchy, button states and section rhythm.
- Responsive breakpoints for mobile/tablet/desktop.
- Keyboard-operable navigation, visible focus behavior inherited from native controls, reduced-motion support, semantic landmarks and descriptive link labels.
- Avoids generic AI gradients, stock-style AI imagery and excessive card decoration.

Reference methodology: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

## Important content and asset verification notes
This is an initial working build, not a verified pixel-perfect reproduction of every live page. Publicly indexed content was used from:
- https://genovity.com/
- https://genovity.com/about-us/
- https://genovity.com/management-team/
- https://genovity.com/genovity-star-suite-products/
- https://genovity.com/appgen/

The live site currently presents a browser verification challenge to automated inspection. Therefore:
1. The current header navigation is a clean proposed information architecture, not guaranteed to match every existing dropdown label/order exactly.
2. Some explanatory text is condensed for the redesign; confirm all approved source copy before launch.
3. The supplied Genovity emblem is represented by a traced SVG asset; compare it with the original master artwork before production. Executive initials and fabricated profile blocks have been removed rather than presented as portraits. Product mock screenshots have been replaced with restrained typographic product panels. Add only approved company-owned portraits, product screenshots, partner logos, testimonials, certificates and licensed font files.
4. Validate all URLs, phone numbers, legal notices, contact forms, analytics, SEO metadata and accessibility before production deployment.
5. No production website has been modified or published by this repository.

## Next development milestones
- Complete page-by-page content inventory against the live website.
- Reproduce the exact current navigation tree and every page URL.
- Replace all temporary brand placeholders with official Genovity assets.
- Add remaining service/product detail pages and verified contact form integration.
- Run Lighthouse, responsive, accessibility and link checks.
- Deploy preview for Genovity approval before production.
