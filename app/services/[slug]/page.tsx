import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { serviceDetails, getService } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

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
      <section className="section section-dark">
        <div className="container service-process">
          <p className="eyebrow">HOW WE WORK</p>
          <h2>Assess. Build. Hand over.</h2>
          <div className="service-process-grid">
            <article><span>01</span><h3>Assess</h3><p>Understand your environment, requirements and delivery priorities.</p></article>
            <article><span>02</span><h3>Build</h3><p>Deliver the agreed work with communication and responsibilities kept clear.</p></article>
            <article><span>03</span><h3>Hand over</h3><p>Share outcomes, documentation and next steps with the relevant stakeholders.</p></article>
          </div>
          <Link className="button button-outline" href="/contact/">Talk to Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
