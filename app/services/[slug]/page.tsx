import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { serviceDetails, getService } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const serviceVisuals: Record<string, string> = {
  "offshore-software-development": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=88",
  "banking-technology": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=88",
  "telecom-and-billing": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=88",
  "software-testing-and-qc": "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1600&q=88",
  "application-support": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=88",
  "implementation": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=88",
  "localization": "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=88",
  "offshore-centre-management": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=88",
};

export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: { title: service.title, description: service.summary, url: `https://genovity.com/services/${service.slug}/`, type: "website" }
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return <section className="page-hero"><div className="container"><p className="eyebrow">SERVICE</p><h1>Service not found.</h1><Link className="button button-primary" href="/services/">View all services</Link></div></section>;
  }

  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY SERVICES / {service.shortTitle.toUpperCase()}</p>
          <h1>{service.title}.</h1>
          <p>{service.intro}</p>
          <Link className="button button-primary" href="/contact/">Discuss this service <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="section section-light">
        <div className="container service-detail-layout">
          <div>
            <p className="eyebrow">POTENTIAL SCOPE</p>
            <h2>Work shaped around your environment.</h2>
            <p>{service.focus}</p>
          </div>
          <div className="service-deliverables">
            <h2>Areas of delivery</h2>
            <ul>{service.deliverables.map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul>
          </div>
        </div>
      </section>
      {service.sections?.map((section, index) => (
        <section className={"section service-specific-section " + (index % 2 === 0 ? "section-light" : "section-dark")} key={section.title}>
          <div className="container service-specific-layout">
            <div className="service-specific-copy">
              <p className="eyebrow">SERVICE DETAIL / 0{index + 1}</p>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              {"items" in section && section.items.length ? <ul>{section.items.map((item: string) => <li key={item}><Check size={17} aria-hidden="true"/><span>{item}</span></li>)}</ul> : null}
            </div>
            {index === 0 ? <div className="service-specific-image"><Image src={serviceVisuals[service.slug] || serviceVisuals["offshore-software-development"]} alt={service.title + " technology environment"} fill sizes="(max-width: 900px) 100vw, 46vw" unoptimized style={{objectFit:"cover"}} /></div> : <div className="service-specific-note"><span>GENOVITY / {service.shortTitle.toUpperCase()}</span><p>{section.title}</p></div>}
          </div>
        </section>
      ))}
      <section className="section section-dark">
        <div className="container service-final-cta"><p className="eyebrow">NEXT STEP</p><h2>Scope the right engagement for your environment.</h2><p>Discuss requirements, dependencies and delivery expectations with Genovity.</p><Link className="button button-outline" href="/contact/">Talk to Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </section>
    </>
  );
}
