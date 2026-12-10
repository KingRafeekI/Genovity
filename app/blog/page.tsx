import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Insights",
  description: "Articles and updates from Genovity on software delivery, banking technology and telecom systems.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY INSIGHTS</p>
          <h1>Ideas and experience from software delivery.</h1>
          <p>Articles and updates related to Genovity's work across software engineering, banking and telecom.</p>
        </div>
      </section>
      <section className="section section-light">
        <div className="container blog-archive">
          <article className="blog-archive-item">
            <p className="eyebrow">ARCHIVE / 27 JULY 2023</p>
            <h2>Telco Billing System Implementation Methodology</h2>
            <p>This article is part of Genovity's earlier website archive. Its original text is being checked against the source before it is republished here.</p>
            <span className="content-status">Original article text pending migration</span>
          </article>
          <div className="blog-contact-note">
            <h2>Looking for something specific?</h2>
            <p>Contact Genovity to discuss software delivery, banking technology or telecom requirements.</p>
            <Link className="text-link" href="/contact/">Contact Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
