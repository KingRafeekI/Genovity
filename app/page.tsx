import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero-shell">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-content">
          <p className="eyebrow">GENUINELY INNOVATIVE</p>
          <h1>Offshore software teams <span>built around your roadmap.</span></h1>
          <p className="hero-lede">Genovity builds, tests and supports software for banking, telecom and product companies. Delivery from Cairo, Egypt.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact/">Book a 30-minute call</Link>
            <Link className="button button-outline" href="/services/">See what we do</Link>
          </div>
        </div>
      </section>
      <section className="data-strip">
        <div className="container data-strip-inner">
          <span>Cairo, Egypt</span><span>Offshore delivery</span><span>Banking &amp; telecom</span><span>Product engineering</span>
        </div>
      </section>
      <section className="setup-note">
        <div className="container">
          <p className="eyebrow">BUILD FOUNDATION</p>
          <h2>The new Genovity website starts here.</h2>
          <p>The approved design system and Next.js application shell are in place. The remaining pages and content will be added in the agreed build sequence.</p>
        </div>
      </section>
    </>
  );
}
