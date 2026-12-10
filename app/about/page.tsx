import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About Genovity",
  description: "Discover Genovity's mission, vision and core values, and learn about our technology work from Cairo, Egypt.",
  alternates: { canonical: "/about/" },
};

const values = [
  { title: "Innovation", note: "We foster creative thinking and explore new ideas to deliver value and drive continuous progress.", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85" },
  { title: "Passion", note: "We bring genuine enthusiasm to technology, excellence and our clients’ success.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
  { title: "Ownership", note: "We take responsibility for our work, actions and outcomes, and remain accountable as a team.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85" },
  { title: "Continuous Improvement", note: "We keep learning, refining our work and looking for better ways to deliver.", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85" },
  { title: "Integrity", note: "We act with honesty, transparency and ethical standards in every interaction.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
  { title: "Teamwork", note: "We collaborate in a supportive environment that values different viewpoints.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85" },
  { title: "Care", note: "We put clients, employees and partners first through support and lasting relationships.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-photo-hero">
        <div className="about-photo-hero-image" />
        <div className="about-photo-hero-shade" />
        <div className="container about-photo-hero-copy">
          <p className="eyebrow">ABOUT GENOVITY</p>
          <h1>Technology with purpose. Progress with people.</h1>
          <p>Genovity is an Egypt-based software services company supporting organisations across banking, telecom and software products.</p>
        </div>
      </section>

      <section className="purpose-section section section-light" aria-labelledby="mission-title">
        <div className="container purpose-grid">
          <div className="purpose-copy">
            <p className="eyebrow">01 / OUR MISSION</p>
            <h2 id="mission-title">Make technology work meaningfully for the people and businesses it serves.</h2>
            <p>To deliver innovative technologies, industry-focused expert consulting and genuine support services that enable our clients to achieve their mission. Our goal is always to sustain the satisfaction of our clients, employees and shareholders.</p>
          </div>
          <div className="about-photo-panel"><Image src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=88" alt="Colleagues collaborating around a laptop" fill sizes="(max-width: 900px) 100vw, 50vw" unoptimized style={{objectFit:"cover"}} /></div>
        </div>
      </section>

      <section className="purpose-section vision-section section">
        <div className="container purpose-grid purpose-grid-reverse">
          <div className="about-photo-panel"><Image src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=88" alt="Contemporary professional office with natural light" fill sizes="(max-width: 900px) 100vw, 50vw" unoptimized style={{objectFit:"cover"}} /></div>
          <div className="purpose-copy">
            <p className="eyebrow">02 / OUR VISION</p>
            <h2>To be a trusted technology name with a positive regional impact.</h2>
            <p>To be known as one of the most experienced regional technology brands, reflecting a positive impact on our customers.</p>
          </div>
        </div>
      </section>

      <section className="values-section section section-light" aria-labelledby="values-title">
        <div className="container">
          <div className="values-heading"><div><p className="eyebrow">03 / WHAT GUIDES US</p><h2 id="values-title">The values behind our work.</h2></div><p>Seven principles define the way Genovity approaches its work, relationships and responsibilities.</p></div>
          <div className="values-grid">
            {values.map((value, index) => (
              <article className="value-item" key={value.title}>
                <div className="value-graphic"><Image src={value.image} alt={value.title + " in a professional workplace"} fill sizes="(max-width: 700px) 100vw, 30vw" unoptimized style={{objectFit:"cover"}} /></div>
                <span className="value-index">0{index + 1}</span>
                <h3>{value.title}</h3><p>{value.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light about-base-section" id="cairo">
        <div className="container about-content">
          <div><p className="eyebrow">OUR BASE</p><h2>Working from Cairo, Egypt.</h2></div>
          <div><p>Genovity is located in 6th of October City, Cairo. Our location connects the company to Egypt’s software engineering talent and working-hour overlap with Europe and the Gulf.</p><p>Our service scope includes offshore software development, testing and quality control, application support, implementation, localization, technical communication and offshore centre management.</p><Link className="text-link" href="/services/">Explore our services <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section className="section section-dark"><div className="container about-focus"><p className="eyebrow">AREAS OF FOCUS</p><h2>Banking technology. Telecom and billing. Product engineering.</h2><p>These are the environments and delivery needs reflected in Genovity's current service and product offering.</p><Link className="button button-outline" href="/contact/">Start a conversation</Link></div></section>
    </>
  );
}
