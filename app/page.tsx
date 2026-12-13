import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code2, Network, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { LINKEDIN_URL, LinkedInMark } from "@/components/linkedin-link";

export const metadata = pageMetadata({
  title: "Genovity | Offshore Software Engineering",
  description: "Genovity builds, tests and supports software for banking, telecom and product companies. Delivery from Cairo, Egypt.",
  path: "/",
  absoluteTitle: true,
});

const sectors = [
  { number: "01", title: "Banking technology", detail: "Software delivery and technology support for banking environments.", href: "/services/banking-technology/", icon: ShieldCheck },
  { number: "02", title: "Telecom & billing", detail: "Technology delivery for telecom operators, billing environments and related platforms.", href: "/services/telecom-and-billing/", icon: Network },
  { number: "03", title: "Software engineering", detail: "Offshore engineering capacity for product teams and software businesses.", href: "/services/offshore-software-development/", icon: Code2 },
];

export default function HomePage() {
  return (
    <>
      <link rel="preload" as="image" fetchPriority="high" href="/hero/genovity-poster-1000.webp" media="(max-width: 1023px)" />
      <link rel="preload" as="image" fetchPriority="high" href="/hero/genovity-poster.webp" media="(min-width: 1024px)" />

      <section className="hero-shell brand-hero">
        <div className="brand-hero-ground" aria-hidden="true" />
        <div className="container hero-content brand-hero-content brand-hero-lead">
          <p className="eyebrow"><span className="eyebrow-line" /> GENUINELY INNOVATIVE</p>
          <h1>Technology expertise.<br /><span>Business understanding.</span></h1>
        </div>
        <figure className="brand-hero-poster">
          <img src="/hero/genovity-poster.webp" srcSet="/hero/genovity-poster-1000.webp 1000w, /hero/genovity-poster.webp 1600w" sizes="(max-width: 1023px) 100vw, 46vw" alt="Illustration of a traveller with a case walking past a stone arch toward a low sun, with communication towers on the horizon" fetchPriority="high" decoding="async" width={1600} height={900} />
        </figure>
        <div className="container hero-content brand-hero-content brand-hero-body">
          <p className="hero-lede">Genovity is an Egypt-based software solutions company working across banking, telecommunications and software businesses — combining engineering services with technology built around real operational needs.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact/">Discuss a requirement <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-outline" href="/services/">Explore our services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="hero-signature"><span>CAIRO, EGYPT</span><i /><span>BANKING TECHNOLOGY</span><i /><span>TELECOMMUNICATIONS</span></div>
        </div>
        <div className="home-hero-image-credit">ENGINEERING · CONSULTING · DELIVERY</div>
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
          <div className="home-product-photo"><Image src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=88" alt="Telecom data centre infrastructure with connected server systems" fill sizes="(max-width: 900px) 100vw, 50vw" unoptimized style={{ objectFit: "cover" }} /></div>
                </div>
      </section>

      <section className="home-capability-note section section-light">
        <div className="container home-capability-inner"><div><p className="eyebrow"><span className="section-index">04</span> HOW WE WORK</p><h2>Clear scope. Thoughtful delivery. Accountable handover.</h2></div><div><p>We begin by understanding your operating environment and requirements, then align the right capabilities around the agreed work.</p><Link className="text-link" href="/services/">See how our services fit together <ArrowUpRight size={17} /></Link></div></div>
      </section>

      <section className="linkedin-band">
        <div className="container linkedin-band-inner">
          <div className="linkedin-band-copy">
            <p className="eyebrow">FOLLOW GENOVITY</p>
            <h2>Genovity on LinkedIn</h2>
            <p>Company news and updates from the Genovity page on LinkedIn.</p>
          </div>
          <a className="linkedin-button" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow Genovity on LinkedIn (opens in a new tab)">
            <LinkedInMark size={26} />
            <span>Follow Genovity on LinkedIn</span>
          </a>
        </div>
      </section>

      <section className="contact-band home-contact-band"><div className="container contact-band-inner"><div><p className="eyebrow">START A CONVERSATION</p><h2>Let’s discuss what your business needs.</h2><p>Talk to Genovity about software delivery, banking technology or telecom requirements.</p></div><Link className="button button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
