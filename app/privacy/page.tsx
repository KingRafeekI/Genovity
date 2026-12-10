export const metadata = {
  title: "Privacy",
  description: "Genovity website privacy information.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><p className="eyebrow">LEGAL</p><h1>Privacy information.</h1><p>How this website is currently configured and what remains to be confirmed before enquiry handling is enabled.</p></div></section>
      <section className="section section-light"><article className="container privacy-copy">
        <p className="eyebrow">CURRENT WEBSITE CONFIGURATION</p>
        <h2>A static information website.</h2>
        <p>This website is being built as a statically generated corporate website. No analytics service or advertising tracker is included in the current implementation.</p>
        <h2>Enquiries and personal information</h2>
        <p>The current website build does not include a connected enquiry form or a configured form-submission endpoint. Do not submit personal information through an unconfigured form. Contact details are provided so visitors can reach Genovity by telephone.</p>
        <h2>Future updates</h2>
        <p>Before an online enquiry form is enabled, Genovity must confirm the service that receives submissions, the information collected, who can access it, where it is stored, how long it is retained and how a person can request access or deletion. This page must be updated to describe the implemented process before that form goes live.</p>
        <h2>Contact</h2>
        <p>For questions about this website, contact Genovity by telephone at +202 38 25 18 49.</p>
      </article></section>
    </>
  );
}
