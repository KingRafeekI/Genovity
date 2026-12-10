export const dynamic = "force-static";

import type { MetadataRoute } from "next";

const routes = [
  "/", "/services/", "/products/", "/products/star-suite/", "/products/appgen/", "/products/express-development/",
  "/about/", "/team/", "/contact/", "/privacy/", "/blog/",
  "/services/offshore-software-development/",
  "/services/banking-technology/",
  "/services/telecom-and-billing/",
  "/services/software-testing-and-qc/",
  "/services/application-support/",
  "/services/implementation/",
  "/services/localization/",
  "/services/offshore-centre-management/",
  "/services/on-track-telco/",
  "/services/on-track-banking/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: "https://genovity.com" + route,
    lastModified: new Date("2026-12-10"),
  }));
}
