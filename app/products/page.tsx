import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "Products & Platforms",
  description: "Explore Genovity Star-Suite, Express Development and software platforms for telecom and business operations.",
  path: "/products/",
});

const starProducts = [
  { name: "Star-CRM", detail: "Customer relationship management with contact records, service requests, interaction history, reporting, analytics and configurable workflows." },
  { name: "Star-eKYC", detail: "Digital identity verification through document capture, information extraction, biometric matching and remote customer onboarding." },
  { name: "Smart-Provisioning", detail: "User lifecycle management and automated provisioning workflows, with integrations, policy controls and audit trails." },
  { name: "Star-Mediation", detail: "Telecom data collection, normalization, transformation, enrichment and correlation for network operations, billing and revenue assurance." },
  { name: "Star-WorkOrder", detail: "Work request creation, tracking, dispatch, resource scheduling, attachments, reporting and operational integrations." },
];

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY PRODUCTS & PLATFORMS</p>
          <h1>Software built around real operating needs.</h1>
          <p>Genovity's product portfolio brings together telecom applications and tools designed to help organisations improve workflows, service delivery and software development.</p>
        </div>
      </section>

      <section className="section section-light product-family-section">
        <div className="container product-family-layout">
          <div className="product-family-intro">
            <p className="eyebrow">01 / STAR-SUITE</p>
            <h2>A connected suite for telecom operations.</h2>
            <p>Star-Suite combines applications and services for telecom operators and service providers. Its portfolio spans customer relationships, digital identity, provisioning, mediation and work order management.</p>
            <Link className="button button-primary" href="/products/star-suite/">Explore Star-Suite <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="product-family-image">
            <Image src="https://images.unsplash.com/photo-1684117234094-02bf80b93297?auto=format&fit=crop&w=1600&q=88" alt="Telecommunications transmission mast against an open sky" fill sizes="(max-width: 900px) 100vw, 48vw" unoptimized style={{objectFit:"cover",objectPosition:"78% 45%"}} />
          </div>
        </div>
        <div className="container product-family-list">
          {starProducts.map((product,index)=><article className="product-family-row" key={product.name}><span className="product-family-number">0{index+1}</span><div><h3>{product.name}</h3><p>{product.detail}</p></div><Link href="/products/star-suite/" aria-label={"Explore "+product.name}><ArrowUpRight size={21}/></Link></article>)}
        </div>
      </section>

      <section className="section section-dark express-platform-section">
        <div className="container express-platform-layout">
          <div className="express-platform-photo" role="img" aria-label="Close-up of software engineering hardware and circuitry" />
          <div>
            <p className="eyebrow">02 / EXPRESS DEVELOPMENT</p>
            <h2>Accelerate the software development cycle.</h2>
            <p>Genovity's Express Development tools were created to help clients speed up development, improve productivity and reduce development costs. The legacy portfolio describes capabilities across requirement analysis, test planning, test design, execution, reporting and retesting, alongside reusable application components.</p>
            <Link className="text-link text-link-light" href="/products/express-development/">Explore Express Development <ArrowUpRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section section-light appgen-promo-section">
        <div className="container appgen-promo-layout">
          <div><p className="eyebrow">03 / APPGEN</p><h2>A low-code application generator platform.</h2><p>AppGen is described in Genovity's legacy material as a platform for scalable, multilingual, cloud-based enterprise applications for web and mobile. Its original page was marked Work in Progress.</p></div>
          <Link className="button button-primary" href="/products/appgen/">Explore AppGen <ArrowUpRight size={17}/></Link>
        </div>
      </section>
      <section className="section section-light platform-framework-section">
        <div className="container">
          <div className="platform-framework-copy">
            <p className="eyebrow">04 / STAR-FRAMEWORK</p>
            <h2>A method for faster, more cost-conscious software development.</h2>
            <p>The original Genovity portfolio describes Star-Framework as a method intended to reduce development costs and speed up software development. Contact Genovity to discuss its current scope and applicability.</p>
          </div>
        </div>
      </section>

      <section className="contact-band"><div className="container contact-band-inner"><div><p className="eyebrow">PRODUCT ENQUIRIES</p><h2>Find the right platform for your environment.</h2><p>Talk with Genovity about product scope, integration needs and technical fit.</p></div><Link className="button button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17}/></Link></div></section>
    </>
  );
}
