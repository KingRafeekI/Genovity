import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Products",
  description: "Explore Genovity software products, including Star-Suite for telecom onboarding, provisioning and digital identity verification.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY PRODUCTS</p>
          <h1>Purpose-built software products.</h1>
          <p>Explore the products and platforms associated with Genovity. Product information is limited to confirmed capabilities.</p>
        </div>
      </section>
      <section className="section section-light">
        <div className="container product-listing">
          <article className="product-listing-item">
            <div><p className="product-kicker">GENOVITY PRODUCT</p><h2>Star-Suite</h2><p>Secure onboarding, automated provisioning and digital identity verification for telecom operators.</p></div>
            <Link className="button button-primary" href="/products/star-suite/">Explore Star-Suite <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </article>
          <article className="product-listing-item product-listing-muted">
            <div><p className="product-kicker">PRODUCT NAME</p><h2>Express Development Platforms</h2><p>Product name retained from Genovity's supplied product list. Detailed public description is pending confirmation.</p></div>
            <span className="content-status">Details to be confirmed</span>
          </article>
          <article className="product-listing-item product-listing-muted">
            <div><p className="product-kicker">PRODUCT NAME</p><h2>D2k2Ang</h2><p>Product name retained from Genovity's supplied product list. Detailed public description is pending confirmation.</p></div>
            <span className="content-status">Details to be confirmed</span>
          </article>
        </div>
      </section>
    </>
  );
}
