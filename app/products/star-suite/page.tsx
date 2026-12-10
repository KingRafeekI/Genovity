import Link from "next/link";
import { ArrowUpRight, Fingerprint, RefreshCw, UserRoundCheck } from "lucide-react";

export const metadata = {
  title: "Star-Suite",
  description: "Genovity Star-Suite supports secure onboarding, automated provisioning and digital identity verification for telecom operators.",
  alternates: { canonical: "/products/star-suite/" },
};

export default function StarSuitePage() {
  return (
    <>
      <section className="page-hero page-hero-product">
        <div className="container">
          <p className="eyebrow">GENOVITY PRODUCT / STAR-SUITE</p>
          <h1>Telecom onboarding and identity capabilities.</h1>
          <p>Genovity Star-Suite brings together secure onboarding, automated provisioning and digital identity verification for telecom operators.</p>
          <Link className="button button-primary" href="/contact/">Discuss Star-Suite <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="section section-light">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">CORE CAPABILITIES</p><h2>Three connected areas of focus.</h2><p className="section-intro">The public product description currently confirms these capabilities; detailed workflows and integrations can be added after technical validation.</p></div>
          <div className="capability-grid">
            <article><UserRoundCheck aria-hidden="true" /><h2>Secure onboarding</h2><p>Support for secure customer onboarding journeys in telecom environments.</p></article>
            <article><RefreshCw aria-hidden="true" /><h2>Automated provisioning</h2><p>Automated provisioning capability for telecom operator workflows.</p></article>
            <article><Fingerprint aria-hidden="true" /><h2>Digital identity verification</h2><p>Digital identity verification capability for telecom operators.</p></article>
          </div>
        </div>
      </section>
      <section className="contact-band"><div className="container contact-band-inner"><div><p className="eyebrow">NEXT STEP</p><h2>Explore whether Star-Suite fits your environment.</h2><p>Speak with Genovity about your telecom requirements.</p></div><Link className="button button-light" href="/contact/">Contact Genovity <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
    </>
  );
}
