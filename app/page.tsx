import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/content/site";
import { ProcessStep, SectionHeading, ServiceCard } from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <section className="hero-shell">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-content">
          <p className="eyebrow">GENUINELY INNOVATIVE</p>
          <h1>Offshore software teams <span>built around your roadmap.</span></h1>
          <p className="hero-lede">Genovity builds, tests and supports software for banking, telecom and product companies. Delivery from Cairo, Egypt.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact/">Book a 30-minute call <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-outline" href="/services/">See what we do</Link>
          </div>
          <p className="hero-footnote">Engineering delivery shaped around the work ahead.</p>
        </div>
        <div className="hero-coordinate" aria-hidden="true">30° 00′ N&nbsp;&nbsp; 31° 00′ E</div>
      </section>

      <section className="data-strip" aria-label="Genovity at a glance">
        <div className="container data-strip-inner">
          <span>Cairo, Egypt</span><span>Offshore delivery</span><span>Banking &amp; telecom</span><span>Product engineering</span>
        </div>
      </section>

      <section className="section section-light" id="what-we-do">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE DO" title="Technology delivery, from first build to ongoing support." description="A focused set of software services for organisations building and operating digital products and business systems." />
          <div className="service-grid">
            {siteContent.services.slice(0, 6).map((service, index) => (
              <ServiceCard key={service.href} {...service} index={String(index + 1).padStart(2, "0")} />
            ))}
          </div>
          <Link className="text-link" href="/services/">Explore all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section section-dark process-section">
        <div className="container">
          <SectionHeading eyebrow="HOW WE WORK" title="A clear path from scope to handover." description="The engagement starts with understanding the work, then moves through delivery with communication and ownership kept in view." light />
          <div className="process-grid">
            {siteContent.process.map((step) => <ProcessStep key={step.number} {...step} />)}
          </div>
        </div>
      </section>

      <section className="section product-section">
        <div className="container product-layout">
          <div className="product-copy">
            <p className="eyebrow">GENOVITY PRODUCT</p>
            <p className="product-kicker">STAR-SUITE</p>
            <h2>Digital onboarding and identity capabilities for telecom.</h2>
            <p>Genovity Star-Suite brings together secure onboarding, automated provisioning and digital identity verification for telecom operators.</p>
            <Link className="button button-primary" href="/products/star-suite/">Discover Star-Suite <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="product-visual" role="img" aria-label="Abstract geometric illustration representing connected onboarding and identity workflows">
            <div className="visual-ring ring-a" /><div className="visual-ring ring-b" />
            <div className="visual-core"><span>STAR</span><strong>SUITE</strong></div>
            <span className="visual-node node-a">IDENTITY</span>
            <span className="visual-node node-b">ONBOARDING</span>
            <span className="visual-node node-c">PROVISIONING</span>
          </div>
        </div>
      </section>

      <section className="section section-light why-section">
        <div className="container why-layout">
          <div>
            <SectionHeading eyebrow="DELIVERY FROM CAIRO" title="A practical base for distributed teams." description="Genovity delivers from Cairo, Egypt, with access to a deep software engineering talent pool and overlapping working hours with Europe and the Gulf." />
            <Link className="text-link" href="/about/">More about Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="why-mark" aria-hidden="true"><span>CAIRO</span><strong>EGYPT</strong><i>30°N / 31°E</i></div>
        </div>
      </section>

      <section className="section section-dark faq-section">
        <div className="container faq-layout">
          <div><SectionHeading eyebrow="GOOD TO KNOW" title="A few useful answers." description="A quick overview of Genovity's location, services and product focus." light /><Link className="text-link text-link-light" href="/contact/">Talk to the team <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
          <div className="faq-list">
            {siteContent.faqs.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{item.question}<i aria-hidden="true">+</i></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band">
        <div className="container contact-band-inner">
          <div><p className="eyebrow">START A CONVERSATION</p><h2>Tell us what you’re building.</h2><p>Discuss your software delivery needs with Genovity.</p></div>
          <Link className="button button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
