import Link from "next/link";
import { ArrowUpRight, Heart, Lightbulb, Sprout, Scale, TrendingUp, UsersRound, UserRoundCheck } from "lucide-react";

export const metadata = {
  title: "About Genovity",
  description: "Discover Genovity's mission, vision and core values, and learn about our technology work from Cairo, Egypt.",
  alternates: { canonical: "/about/" },
};

const values = [
  { title: "Innovation", icon: Lightbulb },
  { title: "Passion", icon: Heart },
  { title: "Ownership", icon: UserRoundCheck },
  { title: "Continuous Improvement", icon: TrendingUp },
  { title: "Integrity", icon: Scale },
  { title: "Teamwork", icon: UsersRound },
  { title: "Care", icon: Sprout },
];

function MissionArtwork() {
  return (
    <div className="purpose-art mission-art" aria-hidden="true">
      <div className="mission-orbit mission-orbit-a" />
      <div className="mission-orbit mission-orbit-b" />
      <div className="mission-core"><span>G</span></div>
      <i className="mission-node mission-node-a" /><i className="mission-node mission-node-b" /><i className="mission-node mission-node-c" />
      <span className="art-label art-label-a">IDEAS</span><span className="art-label art-label-b">EXPERTISE</span><span className="art-label art-label-c">SUPPORT</span>
    </div>
  );
}

function VisionArtwork() {
  return (
    <div className="purpose-art vision-art" aria-hidden="true">
      <div className="vision-sun" />
      <div className="vision-horizon vision-horizon-a" />
      <div className="vision-horizon vision-horizon-b" />
      <div className="vision-path" />
      <div className="vision-marker"><span>G</span></div>
      <span className="art-label art-label-a">PROGRESS</span><span className="art-label art-label-b">POSITIVE IMPACT</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-page-hero">
        <div className="container"><p className="eyebrow">ABOUT GENOVITY</p><h1>Technology with purpose. Progress with people.</h1><p>Genovity is an Egypt-based software services company supporting organisations across banking, telecom and software products.</p></div>
      </section>

      <section className="purpose-section section section-light" aria-labelledby="mission-title">
        <div className="container purpose-grid">
          <div className="purpose-copy">
            <p className="eyebrow"><span className="section-index">01</span> OUR MISSION</p>
            <h2 id="mission-title">Our mission is to make technology work meaningfully for the people and businesses it serves.</h2>
            <p>To deliver innovative technologies, industry-focused expert consulting and genuine support services that enable our clients to achieve their mission. Our goal is always to sustain the satisfaction of our clients, employees and shareholders.</p>
          </div>
          <MissionArtwork />
        </div>
      </section>

      <section className="purpose-section vision-section section">
        <div className="container purpose-grid purpose-grid-reverse">
          <VisionArtwork />
          <div className="purpose-copy">
            <p className="eyebrow"><span className="section-index">02</span> OUR VISION</p>
            <h2 id="vision-title">To be a trusted technology name with a positive regional impact.</h2>
            <p>To be known as one of the most experienced regional technology brands, reflecting a positive impact on our customers.</p>
          </div>
        </div>
      </section>

      <section className="values-section section section-light" aria-labelledby="values-title">
        <div className="container">
          <div className="values-heading"><div><p className="eyebrow"><span className="section-index">03</span> WHAT GUIDES US</p><h2 id="values-title">The values behind our work.</h2></div><p>Seven principles define the way Genovity approaches its work, relationships and responsibilities.</p></div>
          <div className="values-grid">
            {values.map(({ title, icon: Icon }, index) => <article className="value-item" key={title}><span className="value-index">0{index + 1}</span><div className="value-icon"><Icon aria-hidden="true" strokeWidth={1.45} /></div><h3>{title}</h3></article>)}
          </div>
        </div>
      </section>

      <section className="section section-light about-base-section" id="cairo">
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
