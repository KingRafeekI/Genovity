# Genovity — Master Design System

## Source of truth and scope
This system translates the company's public corporate profile and established brand direction into a web UI system. The UI/UX Pro Max skill's official SKILL.md and bundled product, style, color, typography and landing-pattern datasets were inspected to select the catalog matches documented below. The CLI's local BM25 search command was not executed in this environment.

Primary references:
- Corporate profile: https://genovity.com/PDF/Genovity-Profile-Overview-for-Website-version-1.0.pdf
- Live company website: https://genovity.com/
- UI/UX Pro Max skill: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

## Product and audience
- Product: corporate B2B technology and software-services website.
- Audience: CIOs, CTOs, banking and telecom decision-makers, software product companies, and international buyers seeking offshore delivery.
- Primary conversion: qualified business inquiry / partnership conversation.
- Information architecture: company credibility, service capabilities, industry expertise, products, delivery approach, leadership, contact.

## Brand identity
- Primary navy: #062345
- Primary burgundy: #80283A
- White: #FFFFFF
- Pale neutral: #F5F7F9
- Body ink: #17283A
- Muted text: #647487
- Dividers: #DCE3E9
- Burgundy tint for dark-surface micro accents only: #D99AA6
- Avoid gold/yellow as a brand accent, generic AI gradients, random neon, emoji icons, and invented partner/certification marks.
- Brand lockup: circular G emblem + GENOVITY wordmark + GENUINELY INNOVATIVE tagline. The current emblem SVG is traced from the original logo image supplied in this project. Preserve the original proportions, geometry and navy/burgundy colors; do not invent or reinterpret the mark.
- Typeface: Akzidenz Light / Akzidenz Bold. The repository currently references this family first, with Helvetica/Arial fallback. Licensed webfont files are not present and must be supplied/cleared before launch; do not silently substitute a Google font and call it brand-compliant.

## UI/UX Pro Max catalog match
The upstream skill's bundled CSV catalogs were inspected directly:
- Product match: B2B Service (products.csv row 5) — Accessible & Ethical + Minimalism & Swiss Style; Feature-Rich Showcase pattern; professional blue + neutral grey.
- Style match: Minimalism & Swiss Style (styles.csv row 1) — grid-based, spacious, high-contrast, low-decoration, visible focus, keyboard support and reduced motion.
- Accessibility overlay: Accessible & Ethical (styles.csv row 8) — 16px+ body type, visible 3–4px focus ring, semantic HTML, skip links, reduced motion and 44px touch targets.
- Landing pattern: Hero + Features + CTA (landing.csv row 1) and Feature-Rich Showcase (landing.csv row 31).
- Brand override: Genovity's existing navy/burgundy palette and Akzidenz type direction take precedence over generic catalog palettes and font recommendations.

## Visual direction
- Premium, restrained, editorial B2B technology aesthetic.
- Strong navy fields for hero and service/CTA sections; white/light neutral content surfaces.
- Burgundy is the distinctive accent for calls to action, small rules, emphasis and active states.
- Use generous whitespace, clear hierarchy, fine dividers, and disciplined alignment.
- Use authentic product screenshots, approved team portraits, customer evidence and product diagrams when available. Until approved assets exist, use typographic product panels and text-first leadership listings; never fabricate UI screenshots, client logos, certifications, testimonials or executive photography.

## Layout and interaction
- Desktop content width: approximately 1160px; fluid gutters.
- Mobile-first behavior; avoid horizontal overflow.
- Header: visible logo lockup, predictable nav, keyboard-operable mobile menu, clear active and focus states.
- Buttons and important controls: minimum 44px touch target where practical; visible hover/focus/disabled feedback.
- Body text target: 16px with comfortable line-height; avoid tiny text for essential content.
- Use semantic landmarks, descriptive link names, skip link, reduced-motion support and visible keyboard focus.

## Accessibility and pre-delivery gates
- Text contrast target WCAG AA (4.5:1 for normal text; 3:1 for large text and UI components).
- Keyboard test: tab order, dropdowns, mobile menu, Escape close and focus return.
- Responsive checks: 360px, 390px, 768px, 1024px, 1440px; no clipped navigation or horizontal scrolling.
- Reserve image dimensions to reduce layout shift; optimize raster assets to WebP/AVIF and lazy-load below-the-fold imagery.
- Validate all fragment links, image alt text, form labels/errors, external-link behavior and reduced motion.
- Do not mark the website launch-ready until visual screenshots and automated checks have been reviewed.
