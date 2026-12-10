import { existsSync } from "node:fs";
import { join } from "node:path";

const output = join(process.cwd(), "out");
const requiredFiles = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "_headers",
  "_redirects",
  "brand/genovity-logo-dark.svg",
  "brand/genovity-logo-light.svg",
  "services/index.html",
  "products/index.html",
  "products/star-suite/index.html",
  "products/appgen/index.html",
  "products/express-development/index.html",
  "about/index.html",
  "team/index.html",
  "contact/index.html",
  "privacy/index.html",
  "blog/index.html",
  "services/offshore-software-development/index.html",
  "services/software-testing-and-qc/index.html",
  "services/application-support/index.html",
  "services/implementation/index.html",
  "services/localization/index.html",
  "services/offshore-centre-management/index.html",
  "services/on-track-banking/index.html",
  "services/on-track-telco/index.html",
];

const missing = requiredFiles.filter((file) => !existsSync(join(output, file)));
if (missing.length > 0) {
  console.error("Static export is missing required files:");
  for (const file of missing) console.error(`- ${file}`);
  process.exit(1);
}

console.log(`Static export verification passed: ${requiredFiles.length} required files found in out/.`);
