import Link from "next/link";
import { ArrowUpRight, Code2, Network, ShieldCheck } from "lucide-react";

const sectors = [
  { number: "01", title: "Banking technology", detail: "Software delivery and technology support for banking environments.", href: "/services/banking-technology/", icon: ShieldCheck },
  { number: "02", title: "Telecom & billing", detail: "Technology delivery for telecom operators, billing environments and related platforms.", href: "/services/telecom-and-billing/", icon: Network },
  { number: "03", title: "Software engineering", detail: "Offshore engineering capacity for product teams and software businesses.", href: "/services/offshore-software-development/", icon: Code2 },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-shell brand-hero">
        <div className="brand-curve brand-curve-one" aria-hidden="true" />
        <div className="brand-curve brand-curve-two" aria-hidden="true" />
        <div className="brand-hero-watermark" aria-hidden="true">G</div>
        <div className="container hero-content brand-hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> GENUINELY INNOVATIVE</p>
          <h1>Technology expertise.<br /><span>Business understanding.</span></h1>
          <p className="hero-lede">Genovity is an Egypt-based software solutions company working across banking, telecommunications and software businesses — combining engineering services with technology built around real operational needs.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact/">Discuss a requirement <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-outline" href="/services/">Explore our services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="hero-signature"><span>CAIRO, EGYPT</span><i /><span>BANKING TECHNOLOGY</span><i /><span>TELECOMMUNICATIONS</span></div>
        </div>
        <div className="cinematic-stage" aria-hidden="true"><div className="stage-halo" /><div className="stage-person"><i /><b /><span /></div><div className="stage-platform platform-one" /><div className="stage-platform platform-two" /><div className="stage-platform platform-three" /><span className="stage-label stage-label-one">ENGINEERING</span><span className="stage-label stage-label-two">INDUSTRY EXPERTISE</span><span className="stage-label stage-label-three">DELIVERY</span></div>
      </section>

      <section className="home-introduction section section-light">
        <div className="container home-introduction-grid">
          <div><p className="eyebrow"><span className="section-index">01</span> WHO WE ARE</p><h2>Engineering shaped by the environment it serves.</h2></div>
          <div><p className="home-intro-lede">We bring software engineering, implementation and support together with an understanding of the sectors we work in.</p><p>From banking technology and telecom platforms to offshore product development, our work is shaped around the systems, requirements and delivery priorities of each organisation.</p><Link className="text-link" href="/about/">Discover Genovity <ArrowUpRight size={17} /></Link></div>
        </div>
      </section>

      <section className="home-sectors section">
        <div className="container">
          <div className="home-section-heading"><div><p className="eyebrow"><span className="section-index">02</span> OUR AREAS OF FOCUS</p><h2>Three environments.<br /><em>One delivery mindset.</em></h2></div><p>Explore the areas where Genovity's services and technology offering are focused.</p></div>
          <div className="home-sector-list">
            {sectors.map(({ number, title, detail, href, icon: Icon }) => <Link className="home-sector-row" href={href} key={number}><span className="home-sector-number">{number}</span><Icon aria-hidden="true" /><span className="home-sector-copy"><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight className="home-sector-arrow" aria-hidden="true" /></Link>)}
          </div>
          <Link className="text-link" href="/services/">View all software services <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="home-star-suite section section-dark">
        <div className="container home-star-suite-grid">
          <div><p className="eyebrow"><span className="section-index">03</span> GENOVITY PRODUCT</p><p className="product-kicker">STAR-SUITE</p><h2>Telecom onboarding and identity capabilities.</h2><p>Secure onboarding, automated provisioning and digital identity verification for telecom operators.</p><Link className="button button-primary" href="/products/star-suite/">Explore Star-Suite <ArrowUpRight size={17} /></Link></div>
          <div className="star-suite-mark" aria-label="Star-Suite product graphic"><div className="star-suite-swoosh" /><div className="star-suite-orbit" /><div className="star-suite-wordmark"><span>GENOVITY</span><strong>STAR<em>SUITE</em></strong><small>TELECOM BUSINESS PLATFORM</small></div><span className="star-suite-caption caption-identity">IDENTITY</span><span className="star-suite-caption caption-onboarding">ONBOARDING</span><span className="star-suite-caption caption-provisioning">PROVISIONING</span></div>
        </div>
      </section>

      <section className="home-capability-note section section-light">
        <div className="container home-capability-inner"><div><p className="eyebrow"><span className="section-index">04</span> HOW WE WORK</p><h2>Clear scope. Thoughtful delivery. Accountable handover.</h2></div><div><p>We begin by understanding your operating environment and requirements, then align the right capabilities around the agreed work.</p><Link className="text-link" href="/services/">See how our services fit together <ArrowUpRight size={17} /></Link></div></div>
      </section>

      <section className="contact-band home-contact-band"><div className="container contact-band-inner"><div><p className="eyebrow">START A CONVERSATION</p><h2>Let’s discuss what your business needs.</h2><p>Talk to Genovity about software delivery, banking technology or telecom requirements.</p></div><Link className="button button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
