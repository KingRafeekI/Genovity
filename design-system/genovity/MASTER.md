# Genovity — Master Design System

## Source of truth
- Company website: https://genovity.com/
- About: https://genovity.com/about-us/
- Management: https://genovity.com/management-team/
- Star-Suite: https://genovity.com/genovity-star-suite-products/
- AppGen: https://genovity.com/appgen/
- Corporate profile: https://genovity.com/PDF/Genovity-Profile-Overview-for-Website-version-1.0.pdf
- UI/UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

The upstream UI/UX Pro Max instructions and catalog data for B2B products, styles, colors, typography and landing patterns were inspected. The local BM25 CLI search was not executable in the available environment; this is not represented as a completed CLI search.

## Product definition
- Corporate B2B website for software products, specialized technology services and offshore software delivery.
- Audiences: telecom and banking decision-makers, software solution providers, application developers and international buyers.
- Primary conversion: qualified business inquiry.
- Homepage content: positioning, company overview, services, industry focus, banking consulting, product portfolio, delivery approach, leadership and contact.

## Brand identity
- Navy: #062345
- Burgundy: #80283A
- White: #FFFFFF
- Pale neutral: #F6F7F8
- Ink: #1C2D3D
- Muted text: #667687
- Dividers: #E1E6EA
- Rose tint: #D99EAA, used only as a restrained dark-surface accent.
- Logo: assets/genovity-mark.svg is a trace based on the supplied logo image, not the original vector master. Preserve proportions and colors; do not redraw or stylize it again.
- Wordmark: GENOVITY / GENUINELY INNOVATIVE.
- Typeface direction: Akzidenz Light / Akzidenz Bold. Licensed webfont files are not present; CSS uses Helvetica/Arial fallbacks until licensed assets are supplied.

## UI/UX Pro Max decisions applied
- Product category: B2B Service.
- Style: Minimalism & Swiss Style.
- Accessibility direction: Accessible & Ethical.
- Editorial grid, restrained color use, clear typography, consistent spacing, purposeful whitespace, direct service discovery and clear conversion paths.
- Brand colors and Akzidenz direction override generic catalog defaults.
- No generic AI artwork, fake product screenshots, fabricated leadership portraits, invented testimonials, partner marks or unsupported certifications.

## Current visual system
- Maximum content width: 1200px.
- Fluid page gutters: 22px mobile to 76px desktop.
- White glass-effect sticky navigation with restrained hover indicator and navy contact action.
- Cinematic midnight-blue hero with custom wave artwork, subtle orbital geometry, a high-impact headline and a translucent capability panel. Motion is restrained and disabled for reduced-motion preferences.
- Company overview with three concise value statements.
- Deep-blue services section with restrained radial lighting and a simple numbered list.
- Pale neutral industry section with three custom CSS illustration panels: telecom signal waves, banking architecture geometry and software systems geometry.
- Dark banking feature with a low-contrast orbital frame and blue-white typography.
- Product portfolio uses a custom Star-Suite abstract signal/ring composition, not fabricated application screenshots.
- Process and leadership use simple aligned lists, not decorative cards.
- Layered navy contact section with oversized typographic brand motif and deep-space footer.
- Mobile breakpoints: 980px, 760px and 560px.

## Accessibility and responsive gates
- Semantic landmarks, skip link and descriptive navigation labels.
- Mobile navigation is keyboard-operable; Escape closes and focus returns to the toggle.
- Closed mobile navigation is inert to keyboard navigation.
- Visible focus indicator and reduced-motion support.
- Body copy uses readable sizes and line-height.
- Verify no horizontal overflow at 360, 390, 560, 760, 1024 and 1440px.
- Confirm WCAG AA contrast before production.

## Release gates — still outstanding
- Browser screenshots at desktop, tablet and mobile sizes.
- Lighthouse performance, accessibility, SEO and best-practices audits.
- Keyboard and screen-reader review.
- Verify all external links and business contact details.
- Install licensed Akzidenz files and replace traced emblem with official vector master when provided.
- Add only approved leadership portraits, product screenshots, testimonials, partner marks and certification evidence.
- Do not deploy to production until Genovity approves the preview.
