import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Star-Suite",
  description: "Explore the Genovity Star-Suite applications for customer management, eKYC, provisioning, mediation and work order management.",
  alternates: { canonical: "/products/star-suite/" },
};

const modules = [
  {
    id:"01", name:"Star-CRM", summary:"A customer relationship management application for centralising customer information and service interactions.",
    features:["Contact records and communication history","Support tickets, enquiries and issue resolution","Reporting, dashboards and customer analytics","Email, calendar and collaboration integrations","Configurable workflows and automation"],
    image:"https://genovity.com/wp-content/uploads/2023/06/f8a6_vkpc_230125.png"
  },
  {
    id:"02", name:"Star-eKYC", summary:"Digital identity verification and remote onboarding designed to reduce manual document handling.",
    features:["Identity document capture and scanning","Information extraction and biometric matching","Remote onboarding without in-person document submission","Compliance, security and privacy controls","Real-time verification results","Integration with existing systems and workflows"],
    image:"https://genovity.com/wp-content/uploads/2023/06/Digital-Identity-Verification-2.png"
  },
  {
    id:"03", name:"Smart-Provisioning", summary:"User lifecycle and access provisioning workflows that reduce repetitive administration.",
    features:["User onboarding, updates and offboarding","Automated provisioning tasks and orchestration","Rules and policies for access provisioning","System integrations and synchronisation","Compliance logs and audit trails","Configurable workflows that scale with the organisation"],
    image:"https://genovity.com/wp-content/uploads/2023/06/Lifecycle.png"
  },
  {
    id:"04", name:"Star-Mediation", summary:"Telecom data collection, transformation and enrichment for operational and billing environments.",
    features:["Collection from network elements, switches and call-detail records","Support for IP, traditional telephony and proprietary formats","Normalization, enrichment and timestamp transformation","Correlation of data from multiple sources","High-volume processing and performance optimisation"],
    image:"https://genovity.com/wp-content/uploads/2023/06/data-collection.png"
  },
  {
    id:"05", name:"Star-WorkOrder", summary:"Work order management from request submission through dispatch, scheduling and completion.",
    features:["Work request creation, prioritisation and lifecycle tracking","Task assignment, dispatch and notifications","Resource allocation based on skills and availability","Documents, images and manuals attached to work orders","Performance reports and resource utilisation insights","Integrations with asset, inventory and CRM systems"],
    image:"https://genovity.com/wp-content/uploads/2023/06/tracking.png"
  },
];

export default function StarSuitePage() {
  return (
    <>
      <section className="page-hero page-hero-product starsuite-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY PRODUCT / STAR-SUITE</p>
          <h1>Connected applications for telecom operations.</h1>
          <p>Star-Suite brings together applications and services intended to help telecom operators manage customer relationships, verify identities, provision users, process network data and coordinate field work.</p>
          <Link className="button button-primary" href="/contact/">Discuss Star-Suite <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="section section-light starsuite-modules">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">THE APPLICATION PORTFOLIO</p><h2>Five applications. Distinct operational roles.</h2><p className="section-intro">Explore each application by the job it is designed to support.</p></div>
          <div className="starsuite-module-list">
            {modules.map((module,index)=>(
              <article className={"starsuite-module"+(index%2?" is-reversed":"")} key={module.name}>
                <div className="starsuite-module-image"><Image src={module.image} alt={module.name+" product visual"} fill sizes="(max-width: 850px) 100vw, 42vw" unoptimized style={{objectFit:"contain",padding:"1.5rem"}} /></div>
                <div className="starsuite-module-copy"><p className="eyebrow">{module.id} / STAR-SUITE APPLICATION</p><h2>{module.name}</h2><p>{module.summary}</p><ul>{module.features.map(feature=><li key={feature}>{feature}</li>)}</ul></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-dark starsuite-platform-layer">
        <div className="container starsuite-platform-layout">
          <div><p className="eyebrow">PLATFORM-WIDE CAPABILITIES</p><h2>Automation and cross-technology tools.</h2></div>
          <div><p>Genovity's current company profile also describes the Star-Suite platform as including Robotic Process Automation (RPA) and cross-technology tools alongside CRM and eKYC applications. The exact tool catalogue and integrations should be scoped to each operator environment.</p><p>For RPA and eKYC programmes, Genovity describes a Digitalisation to Optimisation (D2O™) implementation cycle, extending from initial digitisation through optimisation.</p><Link className="text-link text-link-light" href="/services/on-track-telco/">Explore On-Track telecom services <ArrowUpRight size={17}/></Link></div>
        </div>
      </section>
      <section className="contact-band"><div className="container contact-band-inner"><div><p className="eyebrow">NEXT STEP</p><h2>Explore the right Star-Suite configuration.</h2><p>Discuss your operating environment, integrations and requirements with Genovity.</p></div><Link className="button button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
    </>
  );
}
