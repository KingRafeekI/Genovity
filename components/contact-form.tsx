"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const contactEmail = "info@genovity.com";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    if (String(data.website || "").trim() !== "") { form.reset(); setStatus("success"); setMessage("Thank you."); return; }
    setStatus("sending");
    setMessage("");

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        setStatus("success");
        setMessage("Thank you. Your enquiry has been submitted.");
      } catch {
        setStatus("error");
        setMessage("The enquiry could not be submitted. Please use the email link or call Genovity.");
      }
      return;
    }

    const subject = encodeURIComponent(`Website enquiry: ${String(data.subject || "Project enquiry")}`);
    const body = encodeURIComponent([
      `Name: ${data.name}`,
      `Company: ${data.company || "Not provided"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Area of interest: ${data.service}`,
      "",
      "Message:",
      String(data.message),
    ].join("\n"));
    const plain = [
      `To: ${contactEmail}`,
      `Subject: ${decodeURIComponent(subject)}`,
      "",
      decodeURIComponent(body),
    ].join("\n");
    setPrepared(plain);
    setCopied(false);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus("success");
    setMessage("Your email application should open with the enquiry prepared. The website does not store this information.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Name *</label>
        <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div className="form-field">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" autoComplete="organization" maxLength={160} />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Work email *</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      <div className="form-field">
        <label htmlFor="contact-phone">Phone</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div className="form-field form-field-wide">
        <label htmlFor="contact-service">Area of interest *</label>
        <select id="contact-service" name="service" required defaultValue="">
          <option value="" disabled>Select a service</option>
          <option>Offshore software development</option>
          <option>Banking technology</option>
          <option>Telecom and billing</option>
          <option>Software testing and QC</option>
          <option>Application support</option>
          <option>Implementation</option>
          <option>Localization</option>
          <option>Offshore centre management</option>
          <option>Star-Suite</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-field form-field-wide">
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" maxLength={160} />
      </div>
      <div className="form-field form-field-wide">
        <label htmlFor="contact-message">How can we help? *</label>
        <textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={5000} />
      </div>
      <div className="form-field form-field-wide form-consent">
        <label><input type="checkbox" name="consent" value="yes" required /> I agree to use the information above to respond to this enquiry. Please read the <Link href="/privacy/">privacy notice</Link>.</label>
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-field-wide form-submit-row">
        <button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Preparing…" : endpoint ? "Send enquiry" : "Prepare email"}</button>
        <p className="form-note">Without a configured form endpoint, this form opens your email application. Nothing is submitted to or stored by this website.</p>
      </div>
      <p className={`form-status form-status-${status}`} role="status" aria-live="polite">{message}</p>
      {prepared && (
        <div className="form-field-wide contact-copy">
          <p>If no email application opened, copy the prepared enquiry and send it to {contactEmail}.</p>
          <button type="button" className="button button-secondary" onClick={async () => {
            try { await navigator.clipboard.writeText(prepared); setCopied(true); } catch { setCopied(false); }
          }}>{copied ? "Copied" : "Copy the enquiry"}</button>
          <textarea readOnly value={prepared} rows={8} aria-label="Prepared enquiry" />
        </div>
      )}
    </form>
  );
}
