import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/sections";

export const metadata = pageMetadata({
  title: "Software Services",
  description: "Explore Genovity's offshore software development, banking technology, telecom, testing, support and implementation services.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY SERVICES</p>
          <h1>Software capabilities for the work that matters.</h1>
          <p>From engineering and quality control to application support and implementation, Genovity works across the software delivery lifecycle.</p>
        </div>
      </section>
      <section className="section section-light">
        <div className="container">
          <SectionHeading eyebrow="OUR SERVICES" title="A connected set of delivery capabilities." description="Choose a service to explore its scope and the kinds of work it can support." />
          <div className="service-grid service-grid-all">
            {siteContent.services.map((service, index) => (
              <Link className="service-card" href={service.href} key={service.href}>
                <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3><p>{service.summary}</p>
                <span className="card-link">Explore service <ArrowUpRight size={17} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
