import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About Genovity",
  description: "Discover Genovity's mission, vision and core values, and learn about our technology work from Cairo, Egypt.",
  alternates: { canonical: "/about/" },
};

const values = [
  { title: "Innovation", note: "We foster creative thinking and explore new ideas to deliver value and drive continuous progress.", type: "innovation" },
  { title: "Passion", note: "We bring genuine enthusiasm to technology, excellence and our clients’ success.", type: "passion" },
  { title: "Ownership", note: "We take responsibility for our work, actions and outcomes, and remain accountable as a team.", type: "ownership" },
  { title: "Continuous Improvement", note: "We keep learning, refining our work and looking for better ways to deliver.", type: "improvement" },
  { title: "Integrity", note: "We act with honesty, transparency and ethical standards in every interaction.", type: "integrity" },
  { title: "Teamwork", note: "We collaborate in a supportive environment that values different viewpoints.", type: "teamwork" },
  { title: "Care", note: "We put clients, employees and partners first through support and lasting relationships.", type: "care" },
];

function ValueGraphic({ type }: { type: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (type) {
    case "innovation":
      return <svg viewBox="0 0 120 120" {...common}><path d="M60 12v13M25 25l9 9M95 25l-9 9M15 60h15M90 60h15" opacity=".35"/><path d="M43 72c-5-5-8-12-8-20a25 25 0 0 1 50 0c0 8-3 15-8 20-4 4-5 8-5 12H48c0-4-1-8-5-12Z"/><path d="M48 91h24M51 99h18M60 34v19l12 8M60 53l-9 7"/><circle cx="60" cy="53" r="3" fill="currentColor" stroke="none"/><path d="M60 5v4M12 42l5 2M103 42l5-2" opacity=".5"/></svg>;
    case "passion":
      return <svg viewBox="0 0 120 120" {...common}><path d="M61 104c-20 0-33-13-33-31 0-14 8-23 18-35 1 12 7 16 12 18-2-19 8-34 22-46 0 18 7 26 15 39 6 9 8 17 5 27-4 17-18 28-39 28Z"/><path d="M61 91c-9 0-15-6-15-14 0-7 5-12 10-18 2 7 5 10 9 11-1-9 4-16 10-22 0 10 8 17 8 28 0 9-9 15-22 15Z" opacity=".55"/><path d="M60 111v5M20 83l-8 4M100 83l8 4" opacity=".45"/></svg>;
    case "ownership":
      return <svg viewBox="0 0 120 120" {...common}><circle cx="60" cy="60" r="39" opacity=".28"/><circle cx="60" cy="60" r="27"/><path d="M60 12v18M60 90v18M12 60h18M90 60h18"/><path d="m60 35 9 23-9 27-9-27 9-23Z"/><circle cx="60" cy="58" r="5" fill="currentColor" stroke="none"/><path d="M60 58 84 37" strokeWidth="2.5"/><path d="M78 37h6v6" opacity=".6"/></svg>;
    case "improvement":
      return <svg viewBox="0 0 120 120" {...common}><path d="M15 98h92" opacity=".35"/><path d="M20 88h18V72h18V56h18V40h18V24h12"/><path d="m91 15 13 9-13 9"/><path d="M20 88c13-2 19-9 27-20 9-13 17-15 27-28 8-10 14-17 28-20" opacity=".4" strokeDasharray="3 5"/><circle cx="29" cy="88" r="4" fill="currentColor"/><circle cx="47" cy="72" r="4" fill="currentColor"/><circle cx="65" cy="56" r="4" fill="currentColor"/><circle cx="83" cy="40" r="4" fill="currentColor"/></svg>;
    case "integrity":
      return <svg viewBox="0 0 120 120" {...common}><path d="M60 15v86M24 34h72M35 34 20 66h30L35 34ZM85 34 70 66h30L85 34Z"/><path d="M20 66c4 9 26 9 30 0M70 66c4 9 26 9 30 0M42 103h36M49 93h22"/><circle cx="60" cy="17" r="5" fill="currentColor" stroke="none"/></svg>;
    case "teamwork":
      return <svg viewBox="0 0 120 120" {...common}><circle cx="60" cy="60" r="11"/><circle cx="60" cy="17" r="9"/><circle cx="98" cy="39" r="9"/><circle cx="98" cy="82" r="9"/><circle cx="60" cy="103" r="9"/><circle cx="22" cy="82" r="9"/><circle cx="22" cy="39" r="9"/><path d="m60 26v23M30 44l21 11M90 44 69 55M90 77 69 65M60 94V71M30 77l21-12" /><path d="M60 49v22M49 60h22" opacity=".5"/></svg>;
    case "care":
      return <svg viewBox="0 0 120 120" {...common}><path d="M60 103V51"/><path d="M60 75C36 75 25 61 27 43c18-2 33 8 33 32ZM60 62c0-21 13-34 32-34 2 20-11 34-32 34Z"/><path d="M60 89c-17 0-27-8-31-21M60 78c17 0 27-8 31-21"/><path d="M43 105h34" opacity=".5"/><circle cx="60" cy="18" r="5" fill="currentColor" stroke="none" opacity=".6"/></svg>;
    default:
      return null;
  }
}

function MissionDiagram() {
  return (
    <div className="purpose-visual mission-visual" aria-label="Mission diagram: innovative technology, expert consulting and genuine support working together for client outcomes">
      <div className="diagram-caption"><span>HOW WE CREATE VALUE</span><i /></div>
      <svg className="mission-flow-svg" viewBox="0 0 620 420" role="img" aria-labelledby="mission-graphic-title">
        <title id="mission-graphic-title">Three connected capabilities leading to client outcomes</title>
        <defs><linearGradient id="missionLine" x1="0" x2="1"><stop offset="0" stopColor="#80283a"/><stop offset="1" stopColor="#4779a5"/></linearGradient></defs>
        <path d="M145 92 C260 92 250 205 355 205 S440 205 480 205" fill="none" stroke="url(#missionLine)" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M145 205 H480" fill="none" stroke="url(#missionLine)" strokeWidth="2.5" strokeLinecap="round" opacity=".7"/>
        <path d="M145 318 C260 318 250 205 355 205" fill="none" stroke="url(#missionLine)" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M145 92V318" fill="none" stroke="#062345" strokeOpacity=".12" strokeDasharray="3 7"/>
        <g className="diagram-node"><circle cx="145" cy="92" r="48"/><path d="M130 97h30M135 84l10-10 10 10M145 74v28"/><text x="145" y="157">INNOVATION</text></g>
        <g className="diagram-node diagram-node-burgundy"><circle cx="145" cy="205" r="48"/><path d="M125 205h40M145 185v40M132 192l26 26M158 192l-26 26"/><text x="145" y="270">EXPERTISE</text></g>
        <g className="diagram-node"><circle cx="145" cy="318" r="48"/><path d="M127 318c8-18 28-18 36 0M132 328h26M145 296v12"/><text x="145" y="383">SUPPORT</text></g>
        <g className="diagram-outcome"><circle cx="480" cy="205" r="76"/><circle cx="480" cy="205" r="60"/><path d="m452 207 18 18 39-43"/><text x="480" y="305">CLIENT OUTCOMES</text></g>
        <circle cx="355" cy="205" r="7" fill="#80283a"/><circle cx="355" cy="205" r="17" fill="none" stroke="#80283a" strokeOpacity=".22"/>
      </svg>
      <p className="diagram-footnote">Technology, consulting and support—aligned around the work that matters.</p>
    </div>
  );
}

function VisionDiagram() {
  return (
    <div className="purpose-visual vision-visual" aria-label="Vision diagram showing a clear direction, regional reach and positive impact">
      <div className="diagram-caption"><span>THE DIRECTION WE WORK TOWARDS</span><i /></div>
      <svg className="vision-path-svg" viewBox="0 0 620 420" role="img" aria-labelledby="vision-graphic-title">
        <title id="vision-graphic-title">A forward path towards trusted regional impact</title>
        <defs><linearGradient id="visionPath" x1="0" x2="1"><stop offset="0" stopColor="#c58b98"/><stop offset="1" stopColor="#ffffff"/></linearGradient></defs>
        <path d="M75 335 C160 330 155 260 235 260 S320 205 380 205 S465 112 540 82" fill="none" stroke="url(#visionPath)" strokeWidth="3" strokeLinecap="round"/>
        <path d="M75 335 C160 330 155 260 235 260 S320 205 380 205 S465 112 540 82" fill="none" stroke="#ffffff" strokeOpacity=".13" strokeWidth="22" strokeLinecap="round"/>
        <path d="M80 365H550M80 365V55" stroke="#ffffff" strokeOpacity=".18" strokeDasharray="3 8" fill="none"/>
        <g className="vision-step"><circle cx="115" cy="328" r="15"/><text x="115" y="294">EXPERIENCE</text></g>
        <g className="vision-step"><circle cx="235" cy="260" r="15"/><text x="235" y="225">EXPERTISE</text></g>
        <g className="vision-step"><circle cx="380" cy="205" r="15"/><text x="380" y="170">TRUST</text></g>
        <g className="vision-step vision-step-final"><circle cx="540" cy="82" r="27"/><circle cx="540" cy="82" r="42" fill="none" stroke="#c58b98" strokeOpacity=".5"/><path d="m529 83 8 8 16-19"/><text x="540" y="145">POSITIVE IMPACT</text></g>
        <path d="m523 91 17-9-1 19" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <p className="diagram-footnote">A long-term ambition: experience, expertise and trust that create positive impact.</p>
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
          <MissionDiagram />
        </div>
      </section>

      <section className="purpose-section vision-section section" aria-labelledby="vision-title">
        <div className="container purpose-grid purpose-grid-reverse">
          <VisionDiagram />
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
            {values.map(({ title, note, type }, index) => <article className={`value-item value-item-${type}`} key={title}><span className="value-index">0{index + 1}</span><div className="value-graphic"><ValueGraphic type={type} /></div><h3>{title}</h3><p>{note}</p></article>)}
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
