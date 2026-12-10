import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Contact",
  description: "Contact Genovity in 6th of October City, Cairo, Egypt by telephone to discuss software services and products.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><p className="eyebrow">CONTACT GENOVITY</p><h1>Let’s talk about the work ahead.</h1><p>Tell us about your software delivery needs and the environment you are working in.</p></div></section>
      <section className="section section-light"><div className="container contact-details-layout">
        <div><p className="eyebrow">REACH THE TEAM</p><h2>Start with a conversation.</h2><p>Call Genovity to discuss offshore software development, banking technology, telecom and billing, testing, support or implementation.</p></div>
        <div className="contact-detail-list">
          <div><Phone aria-hidden="true"/><section><h3>Telephone</h3><a href="tel:+20238251849">+202 38 25 18 49</a><a href="tel:+201002233513">0100 223 3513</a></section></div>
          <div><MapPin aria-hidden="true"/><section><h3>Office</h3><p>Building 225, 6th Touristic Zone,<br/>6th of October City, Cairo, Egypt.</p></section></div>
        </div>
      </div></section>
      <section className="section section-dark"><div className="container contact-end"><p className="eyebrow">PROJECT ENQUIRIES</p><h2>Prefer to write to us?</h2><p>The website enquiry form will be enabled once Genovity provides and verifies its production form endpoint and public contact email. We have not published a non-functional form.</p></div></section>
    </>
  );
}
