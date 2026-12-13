import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "AppGen",
  description: "Genovity AppGen is an application generator platform for low-code, scalable, multilingual, cloud-based enterprise applications for web and mobile.",
  path: "/products/appgen/",
});

export default function AppGenPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GENOVITY PLATFORM / APPGEN</p>
          <h1>Generate enterprise applications with less code.</h1>
          <p>AppGen is described by Genovity as an application generator platform for producing low-code, scalable, multilingual and cloud-based enterprise applications for web and mobile devices.</p>
        </div>
      </section>
      <section className="section section-light">
        <div className="container appgen-layout">
          <div><p className="eyebrow">PLATFORM CAPABILITIES</p><h2>One platform concept. Multiple deployment needs.</h2><p>The original AppGen page identifies a technology foundation that includes JavaScript, TypeScript, HTML, CSS, Angular 2 and Node.js.</p></div>
          <div className="appgen-capabilities">
            <article><span>01</span><h3>Low-code development</h3><p>Accelerate the creation of application experiences with a low-code approach.</p></article>
            <article><span>02</span><h3>Scalable applications</h3><p>Build enterprise applications designed to scale with business requirements.</p></article>
            <article><span>03</span><h3>Multilingual by design</h3><p>Support application experiences across multiple languages.</p></article>
            <article><span>04</span><h3>Cloud, web and mobile</h3><p>Target cloud-based enterprise applications for web and mobile devices.</p></article>
          </div>
        </div>
      </section>
      <section className="section section-dark"><div className="container about-focus"><p className="eyebrow">APPGEN ENQUIRIES</p><h2>Discuss the platform's current development scope.</h2><p>The legacy AppGen page was marked Work in Progress. Contact Genovity for current availability, supported components and implementation status.</p><Link className="button button-outline" href="/contact/">Contact Genovity <ArrowUpRight size={17}/></Link></div></section>
    </>
  );
}
