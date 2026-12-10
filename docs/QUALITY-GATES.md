# Release quality gates

The GitHub Actions workflow `.github/workflows/quality.yml` runs on pushes and pull requests to `main`:

1. Check out the repository and set up Node.js 22 using the currently supported GitHub Actions releases.
2. Install the exact dependency tree from `package-lock.json` with `npm ci`.
3. Run ESLint across the repository.
4. Build the Next.js site in static-export mode.
5. Verify the exported route files, 404 page, sitemap, robots file, Cloudflare headers/redirects and both logo assets.

A successful CI run validates lint, TypeScript compilation, static generation and the required export files. It does not replace manual browser, accessibility, responsive, redirect-response, form-delivery or Lighthouse checks. Record those checks before production release.
