import Link from "next/link";

export const metadata = {
  title: "Our Team",
  description: "Contact Genovity to discuss the people and delivery capabilities needed for your software work.",
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><p className="eyebrow">THE TEAM</p><h1>People and expertise behind the delivery.</h1><p>Genovity brings software engineering and service capabilities together around the needs of banking, telecom and product companies.</p></div></section>
      <section className="section section-light"><div className="container team-note"><p className="eyebrow">MEET GENOVITY</p><h2>We’re preparing the team profiles.</h2><p>Individual names, roles and biographies will be published after the current team details are confirmed. We do not publish invented profiles or use stock portraits as substitutes for real colleagues.</p><Link className="button button-primary" href="/contact/">Get in touch</Link></div></section>
    </>
  );
}
