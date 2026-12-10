import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Building2, Code2, Network, ShieldCheck } from "lucide-react";
import { siteContent } from "@/content/site";

const focusAreas = [
  { number: "01", title: "Banking technology", detail: "Technology delivery and support shaped around banking environments." },
  { number: "02", title: "Telecommunications", detail: "Telecom platforms, billing-related work and operator-focused solutions." },
  { number: "03", title: "Software businesses", detail: "Offshore engineering capacity aligned with product and delivery priorities." },
];

const principles = [
  { icon: Building2, title: "Understand the environment", detail: "Start with the business context, existing systems and the requirements that matter." },
  { icon: Code2, title: "Deliver the agreed work", detail: "Bring software engineering, testing and implementation capabilities around a clear scope." },
  { icon: Network, title: "Support what comes next", detail: "Keep communication, operational support and handover part of the delivery conversation." },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-grid container">
          <div className="home-hero-copy">
            <p className="home-eyebrow"><span /> SOFTWARE. SYSTEMS. SECTOR KNOWLEDGE.</p>
            <h1>Technology expertise.<br /><em>Business understanding.</em></h1>
            <p className="home-hero-lede">Genovity is a software solutions company working across banking, telecommunications and software businesses — combining engineering services with technology built for real operational needs.</p>
            <div className="home-hero-actions">
              <Link className="home-button home-button-primary" href="/contact/">Discuss a requirement <ArrowUpRight size={17} /></Link>
              <Link className="home-text-link" href="/services/">Explore our capabilities <ArrowDownRight size={17} /></Link>
            </div>
            <p className="home-hero-note">CAIRO, EGYPT <span /> BANKING & FINANCIAL SERVICES <span /> TELECOMMUNICATIONS</p>
          </div>
          <aside className="home-focus" aria-label="Genovity areas of focus">
            <div className="home-focus-top"><span>GENOVITY / AREAS OF FOCUS</span><span>01—03</span></div>
            <h2>Specialist knowledge.<br /><em>Practical delivery.</em></h2>
            {focusAreas.map((item) => (
              <Link className="home-focus-row" href={item.number === "01" ? "/services/banking-technology/" : item.number === "02" ? "/services/telecom-and-billing/" : "/services/offshore-software-development/"} key={item.number}>
                <span className="home-focus-number">{item.number}</span>
                <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
            <div className="home-focus-foot"><span>GENUINELY INNOVATIVE</span><span className="home-focus-mark">G.</span></div>
          </aside>
        </div>
        <div className="home-hero-bottom"><div className="container"><span>SOFTWARE ENGINEERING</span><i /><span>TELECOM TECHNOLOGY</span><i /><span>BANKING TECHNOLOGY</span><i /><span>OFFSHORE DELIVERY</span></div></div>
      </section>

      <section className="home-intro section-light">
        <div className="container home-intro-grid">
          <div><p className="home-section-label"><span>01</span> THE COMPANY</p><h2>Specialist knowledge.<br /><em>Meaningful outcomes.</em></h2></div>
          <div className="home-intro-copy">
            <p className="home-lead">Technology works best when the people delivering it understand the business behind it.</p>
            <p>Genovity provides software services and technology solutions to organisations working in demanding business environments. Our focus spans banking technology, telecommunications and software product delivery — from engineering and implementation to testing and ongoing support.</p>
            <Link className="home-inline-link" href="/about/">Get to know Genovity <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="home-capabilities">
        <div className="container">
          <div className="home-section-heading">
            <div><p className="home-section-label"><span>02</span> WHAT WE DO</p><h2>Technology services<br /><em>with a clear purpose.</em></h2></div>
            <p>Flexible capabilities for organisations building, integrating and operating software — scoped around the work that needs to get done.</p>
          </div>
          <div className="home-service-list">
            {siteContent.services.map((service, index) => (
              <Link href={service.href} className="home-service-row" key={service.href}>
                <span className="home-service-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{service.title}</strong>
                <span className="home-service-summary">{service.summary}</span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
          <Link className="home-button home-button-outline" href="/services/">View all services <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="home-industries">
        <div className="container">
          <p className="home-section-label home-section-label-light"><span>03</span> INDUSTRY FOCUS</p>
          <div className="home-industries-heading"><h2>Built around the<br /><em>industries we know.</em></h2><p>Domain knowledge helps us understand the systems, workflows and technology decisions that matter in each sector.</p></div>
          <div className="home-industry-grid">
            <article><span>01 / FINANCIAL SERVICES</span><ShieldCheck size={25} /><h3>Banking technology</h3><p>Software delivery and technology support for banking environments, including work shaped around institutional systems and requirements.</p><Link href="/services/banking-technology/">Explore banking technology <ArrowUpRight size={16} /></Link></article>
            <article><span>02 / TELECOMMUNICATIONS</span><Network size={25} /><h3>Telecom solutions</h3><p>Telecom-focused software services and products supporting areas such as secure onboarding, identity verification and provisioning.</p><Link href="/products/star-suite/">Discover Star-Suite <ArrowUpRight size={16} /></Link></article>
            <article><span>03 / SOFTWARE COMPANIES</span><Code2 size={25} /><h3>Software engineering</h3><p>Offshore development, software testing and delivery support for product companies and solution providers.</p><Link href="/services/offshore-software-development/">Explore engineering services <ArrowUpRight size={16} /></Link></article>
          </div>
        </div>
      </section>

      <section className="home-product">
        <div className="container home-product-grid">
          <div><p className="home-section-label"><span>04</span> A GENOVITY PRODUCT</p><p className="home-product-kicker">STAR-SUITE</p><h2>Digital onboarding and identity capabilities for telecom.</h2><p className="home-product-copy">Genovity Star-Suite brings together secure onboarding, automated provisioning and digital identity verification for telecom operators.</p><Link className="home-button home-button-primary" href="/products/star-suite/">Explore Star-Suite <ArrowUpRight size={17} /></Link></div>
          <div className="home-product-art" aria-label="Star-Suite product identity graphic"><div className="home-product-orbit orbit-one" /><div className="home-product-orbit orbit-two" /><div className="home-product-core"><span>GENOVITY</span><strong>STAR<span>SUITE</span></strong><small>TELECOM BUSINESS PLATFORM</small></div><span className="home-product-node node-one">IDENTITY</span><span className="home-product-node node-two">ONBOARDING</span><span className="home-product-node node-three">PROVISIONING</span></div>
        </div>
      </section>

      <section className="home-approach section-light">
        <div className="container">
          <div className="home-section-heading"><div><p className="home-section-label"><span>05</span> HOW WE WORK</p><h2>Clear scope.<br /><em>Considered delivery.</em></h2></div><p>Every engagement begins with the environment and requirements. The right capabilities and delivery approach follow from there.</p></div>
          <div className="home-principles">{principles.map(({ icon: Icon, title, detail }, index) => <article key={title}><span>0{index + 1}</span><Icon size={24} /><h3>{title}</h3><p>{detail}</p></article>)}</div>
          <div className="home-cairo-note"><span>DELIVERY BASE</span><strong>Cairo, Egypt</strong><p>Working with organisations across banking, telecom and software.</p><Link href="/about/">More about our company <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="home-contact">
        <div className="container home-contact-inner"><div><p className="home-section-label home-section-label-light"><span>06</span> START A CONVERSATION</p><h2>Tell us what your business needs to move forward.</h2><p>Share the challenge, system or delivery requirement you are working through. We’ll help identify where Genovity can contribute.</p></div><Link className="home-button home-button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17} /></Link></div>
      </section>
    </>
  );
}
