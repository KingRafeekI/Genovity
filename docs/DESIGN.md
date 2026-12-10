# Genovity Design System

**Status:** Section 2 design-system proposal — awaiting client approval.  
**Source:** UI/UX Pro Max CLI output generated for the exact query `corporate software services company, offshore engineering, banking and telecom, dark premium B2B`, project `Genovity`.  
**Precedence:** The client-supplied build brief Sections 3–5 override generic skill recommendations wherever they conflict.

## 1. Design direction

A dark-first, premium editorial B2B system. The hero and selected feature bands use a deep navy canvas, restrained burgundy light, large Poppins display typography, a single clear primary action, and lightweight CSS/SVG abstract forms. Light content sections carry long-form copy and service information. Sections alternate dark and light surfaces to preserve reading comfort.

The UI/UX Pro Max output recommended a “Trust & Authority + Conversion” pattern, but its suggested proof devices (client logos, case studies, security badges, testimonials, statistics, and pricing) are explicitly excluded by the brief. The output's generic navy/blue palette and EB Garamond/Lato typography are also rejected because the brand specification is fixed. Accessibility, visible focus, reduced motion, semantic structure, and responsive checks are retained.

## 2. Fixed color tokens

| Token | Value | Use |
|---|---|---|
| `navy` | `#062345` | Primary brand, dark surfaces, headings on light surfaces |
| `navy-deep` | `#04182F` | Gradient depth and dark overlays |
| `burgundy` | `#80283A` | Primary CTA, focus, active states, small accents only |
| `burgundy-deep` | `#601E2C` | Headings on light surfaces only |
| `white` | `#FFFFFF` | Light surfaces and text on dark surfaces |
| `cool-grey` | `#EAEDF0` | Alternate light surface |
| `text-light` | `#12202E` | Body text on light surfaces |
| `text-light-muted` | `#4A5A6A` | Secondary text on light surfaces |
| `border` | `#D7DDE4` | Structural border only where contrast is sufficient; do not rely on it as the sole boundary on white |
| `text-dark` | `#E8EDF3` | Body text on dark surfaces |
| `text-dark-muted` | `#9FB0C2` | Secondary text on dark surfaces |

Burgundy is an accent, not a background. Keep its visible area below approximately 8% of any screen. Body copy is never burgundy. Light-surface links use navy and gain an underline on hover/focus. Dark-surface links use white with a burgundy underline offset.

### Verified contrast ratios

Ratios calculated using the WCAG relative-luminance formula:

| Foreground | Background | Ratio | Result |
|---|---|---:|---|
| White `#FFFFFF` | Burgundy `#80283A` | 9.20:1 | Pass AA / AAA for normal text |
| White `#FFFFFF` | Navy `#062345` | 15.74:1 | Pass AA / AAA for normal text |
| White `#FFFFFF` | Deep navy `#04182F` | 17.84:1 | Pass AA / AAA for normal text |
| Text light `#12202E` | Cool grey `#EAEDF0` | 14.05:1 | Pass AA / AAA |
| Secondary light `#4A5A6A` | Cool grey `#EAEDF0` | 6.03:1 | Pass AA |
| Dark text `#E8EDF3` | Navy `#062345` | 13.37:1 | Pass AA / AAA |
| Muted dark `#9FB0C2` | Navy `#062345` | 7.09:1 | Pass AA |
| Muted dark `#9FB0C2` | Deep navy `#04182F` | 8.04:1 | Pass AA |
| Burgundy-deep `#601E2C` | White `#FFFFFF` | 12.21:1 | Pass AA / AAA |

**Do not use** white text on cool grey, or `#D7DDE4` borders against white as the only visible UI boundary: these pairs do not meet the required contrast for text/UI components. Borders on light surfaces need a darker derived neutral if they communicate a control boundary; decorative separators may remain subtle when not essential to perceiving a component.

## 3. Typography

Exactly two families:

- **Poppins 600 / 700** — display and headings.
- **Inter 400 / 500 / 600** — body copy, labels, navigation, and UI.

Use self-hosted font files or `next/font`; no runtime font CDN. Preload only the critical weights. Use fluid `clamp()` sizes and avoid layout shift.

| Role | Desktop target | Line height | Weight |
|---|---:|---:|---:|
| Display / hero | `clamp(3rem, 6.5vw, 6.5rem)` | 1.02–1.08 | Poppins 700 |
| H1 | `clamp(2.75rem, 5vw, 5rem)` | 1.05 | Poppins 700 |
| H2 | `clamp(2rem, 3.5vw, 3.25rem)` | 1.08–1.1 | Poppins 600/700 |
| H3 | `clamp(1.25rem, 2vw, 1.75rem)` | 1.2 | Poppins 600 |
| Body | `1rem` | 1.65 | Inter 400 |
| UI / labels | `0.875rem–1rem` | 1.4–1.5 | Inter 500/600 |
| Eyebrow | `0.75rem` | 1.4 | Inter 600, uppercase, tracked |

Display sizes use letter-spacing near `-0.02em`. Do not use a third font family.

## 4. Layout and spacing tokens

Base spacing unit: 4px. Use a consistent 4px scale.

| Token | Value |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-20` | 80px |
| `space-24` | 96px |
| `space-32` | 128px |

Section vertical rhythm: 96px desktop, 64px tablet, 40px mobile. Use a centered content container with a readable maximum width and fluid side gutters. Use CSS logical properties (for example, `margin-inline`, `padding-inline`) so layout direction can support a later Arabic phase.

## 5. Radius, borders, and shadows

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 6px | Small controls and compact media |
| `radius-md` | 12px | Service and feature panels |
| `radius-lg` | 20px | Large glass feature surfaces |
| `radius-pill` | 999px | CTA buttons and compact chips |
| `border-width` | 1px | Card and section boundaries |
| `shadow-card` | none | Cards are bordered, not shadow-led |
| `shadow-glow` | low-opacity navy/burgundy radial glow | Decorative hero/feature atmosphere only |

Use restrained glass surfaces only in dark feature sections. Do not make every content block a glass card. No heavy drop shadows, ornamental frames, or repeated card grids without hierarchy.

## 6. Motion tokens

| Token | Value |
|---|---|
| Reveal duration | 500ms |
| Reveal easing | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Reveal offset | 24px upward |
| Child stagger | 60ms |
| Trigger | 15% intersection visibility |
| Hover duration | 180ms ease |
| Card hover | translateY(-2px) |
| Arrow hover | translateX(4px) |
| Button hover | darken by 8%, preserve hue |

Reveal once. Respect `prefers-reduced-motion: reduce`: no transform, no stagger/delay, immediate visibility. No parallax on text, scroll-jacking, autoplay, cursor effects, spinning, or bouncing. Header scroll state is a class toggle without layout shift.

## 7. Component inventory

- **Shell:** SkipLink, Header, MobileMenu, Footer.
- **Navigation and metadata:** Breadcrumbs, SectionHeading, DataStrip.
- **Hero and brand visuals:** Hero, GradientObject, Reveal.
- **Content presentation:** ServiceCard, StepCard, GlassCard, ProductFeature, TeamCard, Prose.
- **Interaction:** Accordion, CTABand, ContactForm.
- **Page states:** NotFoundState, EmptyState.
- **Utilities:** SEO metadata helpers, canonical URL helper, static sitemap/robots generation.

All page copy and collection data belong in typed modules under `content/`; components receive content as props. No page-specific marketing copy is embedded in JSX.

## 8. Imagery and brand assets

Use only the supplied original dark/light logo files, unchanged, directly on their intended surfaces. Never redraw, crop, stretch, frame, recolor, or repeat the logo excessively. Render the tagline separately as selectable HTML when needed.

Create lightweight CSS/SVG abstract forms: navy-to-burgundy gradient meshes, soft glows, fine geometric line work, and restrained glass effects. No stock people, generic illustration packs, fake product screenshots, client marks, portraits, or invented proof assets.

## 9. Accessibility and responsive gates

- WCAG 2.2 AA target; body text contrast at least 4.5:1 and large text/UI boundaries at least 3:1.
- Semantic landmarks, one H1 per route, logical heading order, skip link, visible 2px burgundy focus ring with 2px offset.
- All controls keyboard reachable; minimum 44px touch targets.
- Accessible accordion with `aria-expanded`, one panel open at a time, keyboard support.
- Responsive checks at 360px, 375px, 768px, 1024px, and 1440px; no horizontal overflow.
- Reduced-motion behavior verified.
- Static export and optimized local fonts/images; no analytics or third-party form tracking.

## 10. Why this direction fits Genovity

A dark-first editorial system gives a software services company a focused technical identity without pretending to have a public client roster or performance record. Navy provides a stable, familiar enterprise foundation; burgundy supplies a distinctive but restrained brand accent. Large, direct typography and alternating light reading surfaces keep capability descriptions clear, while abstract brand-native graphics add visual character without stock photography or fabricated product evidence. The result presents what Genovity can deliver and how engagements work, rather than manufacturing credibility signals the company cannot substantiate.

## 11. Decisions deferred to implementation

- Confirm the exact two original 607×160 logo files and place them in `public/` unchanged.
- Confirm whether licensed Poppins and Inter font files are available; otherwise use `next/font` with a permitted build-time source and ensure no runtime CDN.
- Verify all contrast pairs introduced by actual component states during implementation; this document records the fixed core combinations, not every possible future state.
- The UI/UX Pro Max CLI's generated raw output is saved locally as `docs/design-system-output.md`. Commit that exact generated file without manually replacing its content; its generic recommendations remain subordinate to the client brief.
