"use client";

import { useEffect, useState } from "react";
import { contactEmail, contactTopics, contactTimelines } from "../contact-details";

export default function ContactForm() {
  const [interest, setInterest] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("interest");
    if (contactTopics.includes(value)) setInterest(value);
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus({ type: "pending", message: "Sending your enquiry…" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));
      setStatus({
        type: response.ok ? "success" : "error",
        message: result.message || (response.ok ? "Your enquiry was sent." : "Unable to send. Please try again."),
      });
      if (response.ok) {
        form.reset();
        setInterest("");
      }
    } catch {
      setStatus({ type: "error", message: "Unable to connect. Please try again or email us directly." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form id="inquiry" className="form-card" onSubmit={submit} aria-busy={sending}>
      <div className="two">
        <label>Full name<input name="name" placeholder="Your name" autoComplete="name" required maxLength={100} /></label>
        <label>Work email<input name="email" placeholder="you@company.com" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <div className="two">
        <label>Company<input name="company" placeholder="Company name" autoComplete="organization" maxLength={150} /></label>
        <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={48} placeholder="Contact number" /></label>
      </div>
      <label>I'm interested in
        <select name="interest" required value={interest} onChange={event => setInterest(event.target.value)}>
          <option value="">Select a solution</option>
          {contactTopics.map(topic => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label>Project timeline
        <select name="timeline" required defaultValue="">
          <option value="">Select a timeline</option>
          {contactTimelines.map(timeline => <option key={timeline}>{timeline}</option>)}
        </select>
      </label>
      <label>Tell us about your project
        <textarea name="message" required minLength={10} maxLength={600} placeholder="Describe your goals, requirements or current workflow" />
      </label>
      <button className="button primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send enquiry"}</button>
      <p>Prefer email? <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
      <p className="status" id="notice" role="status" aria-live="polite" data-state={status.type}>{status.message}</p>
    </form>
  );
}
