# Genovity — Master Design System

## Source of truth
- Company website: https://genovity.com/
- About: https://genovity.com/about-us/
- Management: https://genovity.com/management-team/
- Star-Suite: https://genovity.com/genovity-star-suite-products/
- AppGen: https://genovity.com/appgen/
- Corporate profile: https://genovity.com/PDF/Genovity-Profile-Overview-for-Website-version-1.0.pdf
- UI/UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

The upstream UI/UX Pro Max SKILL.md and bundled product, style, color, typography and landing-pattern catalogs were inspected. The local BM25 CLI search was not executable in the available environment; do not describe this as a completed CLI search.

## Product definition
- Product: corporate B2B software, technology services and product portfolio website.
- Primary audiences: banking and telecom decision-makers, software solution providers, application developers and international buyers seeking offshore software services.
- Primary conversion: qualified business inquiry.
- Core content: company positioning, specialist capabilities, sector expertise, banking consulting, products, delivery process, leadership and contact.

## Brand identity
- Navy: #062345
- Burgundy: #80283A
- White: #FFFFFF
- Pale neutral: #F4F6F7
- Ink: #14283B
- Muted text: #617285
- Dividers: #DCE3E9
- Rose tint: #D6A0AA (dark-surface micro accent only)
- Logo: assets/genovity-mark.svg is traced from the original image supplied by the user. It is not the original vector master. Preserve its proportions and colors; do not redraw or stylize it again.
- Wordmark: GENOVITY with GENUINELY INNOVATIVE tagline.
- Typeface direction: Akzidenz Light / Akzidenz Bold. Licensed webfont files are not currently present. The CSS uses system fallbacks; do not claim the licensed font is embedded.

## UI/UX Pro Max decisions applied
- Product category: B2B Service.
- Primary style: Minimalism & Swiss Style.
- Accessibility overlay: Accessible & Ethical.
- Layout direction: editorial hero, clear capabilities list, industry focus, product showcase, delivery process and decisive contact CTA.
- Brand override: corporate navy/burgundy and Akzidenz direction take precedence over generic catalog palettes and font suggestions.
- Avoid generic AI imagery, decorative gradients, fabricated app screenshots, fake team portraits, invented testimonials, partner marks or certifications.

## Layout system
- Maximum content width: 1240px.
- Fluid gutters: 22px mobile up to 72px desktop.
- Header: sticky white navigation with restrained underline hover state and burgundy CTA.
- Hero: deep navy field, large editorial typography, genuine logo emblem and restrained orbit/capability composition.
- Services: dark navy numbered capability list with direct inquiry paths.
- Industries: light neutral three-column editorial layout; stack on mobile.
- Banking feature: burgundy full-width statement and consulting copy.
- Products: structured horizontal product rows; brand typography only, no invented product UI screenshots.
- Delivery: three-stage process with clear hierarchy.
- Leadership: names/titles only until approved portrait assets and bios are available.
- Contact: high-contrast navy CTA with direct email and telephone links.
- Responsive breakpoints: 1050px, 820px and 600px.

## Accessibility gates
- Semantic landmarks, skip link, descriptive nav and CTA labels.
- Keyboard-operable mobile navigation, Escape closes and focus returns to menu toggle.
- Visible focus outline.
- Body copy 16px base with readable line-height.
- Reduced-motion preference honored.
- Mobile layouts must not cause horizontal overflow.
- Verify at 360, 390, 600, 768, 1024 and 1440px.
- Check contrast against WCAG AA before production.

## Release gates — not yet completed
- Browser screenshots at desktop, tablet and mobile widths.
- Lighthouse performance, accessibility, SEO and best-practices audits.
- Keyboard and screen-reader review.
- Link and contact detail verification.
- Licensed Akzidenz font installation and exact logo-master comparison.
- Add approved leadership portraits, product screenshots, testimonials, partner marks and certification evidence only after receiving official assets.
- No production deployment until Genovity approves the preview.
