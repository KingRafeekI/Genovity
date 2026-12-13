import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "Insights",
  description: "Technical articles and updates from Genovity on software delivery, banking technology and telecom systems.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY INSIGHTS</p>
          <h1>Ideas and experience from software delivery.</h1>
          <p>Technical perspectives from Genovity's work across software engineering, banking and telecommunications.</p>
        </div>
      </section>
      <section className="section section-light">
        <div className="container blog-archive">
          <article className="blog-archive-item">
            <p className="eyebrow">BILLING / 27 JULY 2023 / MAHMOUD SALLAM</p>
            <h2>Telco Billing System Implementation Methodology</h2>
            <p>Billing implementation starts by understanding the operator's operating model. A greenfield deployment for a new operator differs fundamentally from migrating an established operator from an existing billing platform.</p>
            <h3>Implementation phases</h3>
            <ol>
              <li><strong>Scoping:</strong> identify and analyse scope, identify and resolve gaps, prepare user acceptance testing and build the go-live plan.</li>
              <li><strong>Delivery:</strong> install the application, configure the system, conduct user acceptance testing, train users, go live, tune hardware and applications, and hand over operations.</li>
            </ol>
            <h3>Greenfield implementation</h3>
            <p>A new operator may benefit from a smaller product gap and the absence of legacy data migration. The implementation plan must still address a new operating environment, process baselines, network-element integration, protocol readiness, roaming agreements and clearing-house connections.</p>
            <h3>Migration implementation</h3>
            <p>An established operator typically has defined business processes, integration protocols and an experienced operations team. The migration plan must account for legacy data translation, operational backlogs, parallel-run workload, performance tuning, agent training and the transition from the old system to the new one.</p>
            <p>The original article stresses that scoping must be completed before later phases begin, and that the go-live plan should resolve the dependencies and risks specific to the operator.</p>
            <p className="blog-source-note">Originally published on Genovity's website on 27 July 2023. Edited for clarity while preserving the original implementation methodology.</p>
          </article>
          <div className="blog-contact-note">
            <h2>Discuss a telecom implementation.</h2>
            <p>Talk to Genovity about billing platforms, system integration, data migration and project delivery.</p>
            <Link className="text-link" href="/contact/">Contact Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
