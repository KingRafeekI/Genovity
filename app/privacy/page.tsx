import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Privacy",
  description: "Information about how the Genovity website handles visitor information and enquiries.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><p className="eyebrow">LEGAL</p><h1>Website privacy information.</h1><p>How the current website is configured and what happens when you contact Genovity.</p></div></section>
      <section className="section section-light"><article className="container privacy-copy">
        <p className="eyebrow">CURRENT WEBSITE CONFIGURATION</p>
        <h2>Website operation</h2>
        <p>This website is intended to be delivered as a statically generated corporate website. The current implementation does not include analytics services, advertising trackers or behavioural profiling tools.</p>
        <h2>Enquiries by email</h2>
        <p>If you use the enquiry form while no production form endpoint is configured, the website prepares an email in your device’s default email application addressed to info@genovity.com. The form does not transmit or store the information on the website. Your email application and email provider handle the message after you choose to send it.</p>
        <h2>Online form submissions</h2>
        <p>If Genovity later configures an online form endpoint, this notice must be updated before the endpoint is enabled. The published notice must identify the receiving service, the information collected, who can access it, where it is stored, the retention period and how individuals can request access or deletion. Do not enable an endpoint until those details are confirmed.</p>
        <h2>Telephone and email contact</h2>
        <p>Visitors may contact Genovity by telephone at +202 38 25 18 49 or by email at info@genovity.com. Information shared through those channels is handled through the relevant telecommunications and email services.</p>
        <h2>Updates to this notice</h2>
        <p>This page describes the current website implementation. It must be reviewed whenever the website begins collecting or processing visitor information through additional services.</p>
      </article></section>
    </>
  );
}
