import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About Genovity",
  description: "Learn about Genovity, a Cairo-based software services company supporting banking, telecom and product companies.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><p className="eyebrow">ABOUT GENOVITY</p><h1>Software delivery grounded in the work your business needs.</h1><p>Genovity is an Egypt-based software services company supporting organisations across banking, telecom and software products.</p></div>
      </section>
      <section className="section section-light" id="cairo">
        <div className="container about-content">
          <div><p className="eyebrow">OUR BASE</p><h2>Working from Cairo, Egypt.</h2></div>
          <div><p>Genovity is located in 6th of October City, Cairo. The location offers access to a deep software engineering talent pool and working-hour overlap with Europe and the Gulf.</p><p>Our service scope includes offshore software development, testing and quality control, application support, implementation, localization, technical communication and offshore centre management.</p><Link className="text-link" href="/services/">Explore our services <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container about-focus"><p className="eyebrow">AREAS OF FOCUS</p><h2>Banking technology. Telecom and billing. Product engineering.</h2><p>These are the environments and delivery needs reflected in Genovity's current service and product offering.</p><Link className="button button-outline" href="/contact/">Start a conversation</Link></div>
      </section>
    </>
  );
}
