# Genovity logo assets

The site now uses the official horizontal Genovity secondary logo artwork extracted as vector paths from the supplied **4- Brand Guide - Genovity.pdf**:

- `genovity-logo-light.svg` — navy/burgundy artwork for light surfaces.
- `genovity-logo-dark.svg` — white/burgundy artwork for dark navy surfaces.

The artwork was extracted from the brand guide's logo pages; it was not redrawn or typeset with substitute fonts. The transparent SVG variants preserve the brand guide's geometry and colours. The source guide shows this horizontal lockup as the secondary logo and provides variants for light and dark backgrounds.

The original standalone 607×160 master files were not present in the Library. If those masters are supplied later, compare them against these vectors and replace only if they are the approved current masters. Do not stretch, recolour, add effects, or alter the logo proportions.

The website uses these files through `components/brand-mark.tsx`. Pass `background="dark"` on dark surfaces and `background="light"` on light surfaces.
