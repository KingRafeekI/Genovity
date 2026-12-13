import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata({
  title: "Express Development",
  description: "Genovity Express Development tools help accelerate software development cycles, productivity and delivery.",
  path: "/products/express-development/",
});

const stages=["Requirement analysis","Test planning","Test design","Test execution","Reporting","Retesting"];

export default function ExpressDevelopmentPage(){
 return (
  <>
   <section className="page-hero"><div className="container"><p className="eyebrow">GENOVITY / EXPRESS DEVELOPMENT</p><h1>Accelerate delivery. Improve development productivity.</h1><p>Genovity created a set of software tools under the Express Development brand to help clients speed up development cycles, improve productivity and reduce development costs.</p></div></section>
   <section className="section section-light"><div className="container express-detail-layout"><div><p className="eyebrow">DEVELOPMENT TOOLKIT</p><h2>Structured support across the software lifecycle.</h2><p>The legacy portfolio describes tools and service capabilities spanning requirements, test preparation, execution and quality feedback. These capabilities support a more repeatable development process.</p></div><ol className="express-stage-list">{stages.map((stage,i)=><li key={stage}><span>0{i+1}</span><strong>{stage}</strong></li>)}</ol></div></section>
   <section className="section section-dark"><div className="container express-framework-layout"><div><p className="eyebrow">STAR-FRAMEWORK</p><h2>A method intended to reduce cost and speed up software development.</h2></div><div><p>Genovity's original company material describes Star-Framework as an approach to reducing software development costs and accelerating delivery. Detailed methodology, supported technologies and current availability should be confirmed with the product team.</p><Link className="text-link text-link-light" href="/contact/">Discuss Express Development <ArrowUpRight size={17}/></Link></div></div></section>
  </>
 );
}
