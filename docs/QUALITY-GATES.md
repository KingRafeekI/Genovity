# Release quality gates

The GitHub Actions workflow `.github/workflows/quality.yml` runs:

1. Dependency installation on Node.js 22 using the committed npm lockfile.
2. GitHub Actions checkout/setup use the current supported major releases.
2. ESLint across the repository.
3. A production Next.js build using static export.

A successful CI run validates lint and compilation/static generation only. It does not replace manual browser, accessibility, responsive, redirect, form-delivery or Lighthouse checks. Record those checks before production release.
