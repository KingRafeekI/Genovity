import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return (
    <div className={light ? "section-heading section-heading-light" : "section-heading"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-intro">{description}</p> : null}
    </div>
  );
}

export function ServiceCard({ title, href, summary, index }: { title: string; href: string; summary: string; index: string }) {
  return (
    <Link className="service-card" href={href}>
      <span className="card-index">{index}</span>
      <h3>{title}</h3>
      <p>{summary}</p>
      <span className="card-link">Explore service <ArrowUpRight size={17} aria-hidden="true" /></span>
    </Link>
  );
}

export function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <article className="process-step">
      <span className="step-number">{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export function FeatureLine({ children }: { children: React.ReactNode }) {
  return <li className="feature-line"><Check size={18} aria-hidden="true" /> <span>{children}</span></li>;
}
