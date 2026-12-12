import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact",
  description: "Contact Genovity in 6th of October City, Cairo, Egypt by telephone or email to discuss software services and products.",
  alternates: { canonical: "/contact/" },
  openGraph: { title: "Contact Genovity", description: "Discuss software delivery, banking technology, telecom and product requirements with Genovity.", url: "https://genovity.com/contact/", type: "website" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><p className="eyebrow">CONTACT GENOVITY</p><h1>Let’s talk about the work ahead.</h1><p>Tell us about your software delivery needs and the environment you are working in.</p></div></section>
      <section className="section section-light"><div className="container contact-details-layout">
        <div><p className="eyebrow">REACH THE TEAM</p><h2>Start with a conversation.</h2><p>Call or email Genovity to discuss offshore software development, banking technology, telecom and billing, testing, support or implementation.</p><a className="contact-booking-link" href="mailto:info@genovity.com?subject=30-minute%20conversation" rel="noreferrer">Email us to schedule a 30-minute conversation <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        <div className="contact-detail-list">
          <div><Phone aria-hidden="true"/><section><h3>Telephone</h3><a href="tel:+20238251849">+202 38 25 18 49</a><a href="tel:+201002233513">0100 223 3513</a></section></div>
          <div><Mail aria-hidden="true"/><section><h3>Email</h3><a href="mailto:info@genovity.com">info@genovity.com</a></section></div>
          <div><MapPin aria-hidden="true"/><section><h3>Office</h3><p>Building 225, 6th Touristic Zone,<br/>6th of October City, Cairo, Egypt.</p></section></div>
        </div>
      </div></section>
      <section className="section section-dark"><div className="container contact-form-layout">
        <div className="contact-form-intro"><p className="eyebrow">PROJECT ENQUIRIES</p><h2>Tell us a little about your requirements.</h2><p>Complete the fields and prepare an enquiry email. If a production form endpoint is configured, the form will submit to that endpoint instead.</p><p className="contact-email-note">Prefer email? <a href="mailto:info@genovity.com">info@genovity.com</a></p></div>
        <ContactForm />
      </div></section>
    </>
  );
}
