import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "On-Track Expert Services for Telecom",
  description: "Telecom technology consulting, system integration, data migration and project management from Genovity.",
  path: "/services/on-track-telco/",
});

const capabilities=[
 ["BSS / OSS","Business and operational support systems across telecom service environments."],
 ["Mediation","Collection, transformation and consolidation of network and usage data."],
 ["CRM & eKYC","Customer relationship and digital identity capabilities for operator journeys."],
 ["Provisioning","Service activation and provisioning workflows."],
 ["Fraud management","Technology support for fraud control and revenue assurance."],
 ["Billing & service delivery","Billing platforms, marketing automation and service delivery management."]
];

export default function OnTrackTelcoPage(){return <><section className="page-hero"><div className="container"><p className="eyebrow">ON-TRACK EXPERT SERVICES / TELECOM</p><h1>Technology solutions for complex telecom operations.</h1><p>Genovity's On-Track business line addresses telecom challenges through industry-focused technology solutions, integration and expert services.</p></div></section><section className="section section-light"><div className="container ontrack-intro"><div><p className="eyebrow">INDUSTRY CHALLENGES</p><h2>Designed around the realities of telecom operators.</h2></div><div><p>Telecom operators face intense competition, changing customer expectations, emerging technologies and regulatory change. Operational priorities also include customer retention, usage growth, fraud control, revenue assurance, complex system integration and data migration during expansion or upgrades.</p></div></div><div className="container ontrack-capabilities">{capabilities.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section><section className="section section-dark"><div className="container ontrack-delivery"><div><p className="eyebrow">HOW WE SUPPORT</p><h2>Integration, migration and expert delivery.</h2></div><div><h3>System integration</h3><p>Integration across billing systems, telecom CRM, service provisioning, mediation and robotic process automation, supported by integration frameworks and API management.</p><h3>Data migration</h3><p>Assessment of existing infrastructure, migration planning, downtime reduction, data validation and verification, with security and confidentiality treated as priorities.</p><h3>Project management and consulting</h3><p>Strategic guidance and project management across CRM, billing, customer care and customer experience improvement.</p><Link className="text-link text-link-light" href="/contact/">Discuss a telecom requirement <ArrowUpRight size={17}/></Link></div></div></section></>}
