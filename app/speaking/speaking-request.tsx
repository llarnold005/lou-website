"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

const recipient = "louislarnold93@gmail.com";
const value = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
const field = (label: string, answer: string) => `${label}: ${answer || "Not yet confirmed"}`;

export default function SpeakingRequest() {
  const [draft, setDraft] = useState<{ subject: string; body: string; href: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Speaking & event engagement inquiry: ${value(form, "event")}`;
    const body = [
      "Hello Louis,", "", "I'd like to discuss a potential speaking or event engagement.", "",
      field("Organizer", value(form, "name")), field("Organization", value(form, "organization")),
      field("Contact email", value(form, "email")), field("Event", value(form, "event")),
      field("Date / timing", value(form, "date")), field("Engagement type", value(form, "engagement")),
      field("Location / delivery", value(form, "location")), field("Audience", value(form, "audience")),
      field("Topic", value(form, "topic")), field("Budget", value(form, "budget")),
      "", field("Additional details", value(form, "details")), "", "Thank you!"
    ].join("\n");
    setDraft({ subject, body, href: `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` });
    setCopied(false);
    setCopyFailed(false);
  }
  function changed() { if (draft) setDraft(null); setCopied(false); setCopyFailed(false); }
  async function copy() {
    if (!draft) return;
    try { await navigator.clipboard.writeText(`To: ${recipient}\nSubject: ${draft.subject}\n\n${draft.body}`); setCopied(true); setCopyFailed(false); }
    catch { setCopyFailed(true); }
  }

  return (
    <div className="speaking-form-shell">
      <form className="speaking-form" onSubmit={prepare} onChange={changed}>
        <div className="speaking-form-header"><span className="section-code">EVENT INQUIRY</span><span>* Required</span></div>
        <div className="speaking-fields">
          <label>Organizer name *<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>Organization *<input name="organization" autoComplete="organization" maxLength={120} required /></label>
          <label className="speaking-wide">Contact email *<input name="email" type="email" autoComplete="email" maxLength={160} required /></label>
          <label>Event name *<input name="event" maxLength={120} required /></label>
          <label>Event date or timing<input name="date" placeholder="e.g. Spring 2027 or March 11–12" maxLength={100} /></label>
          <label>Engagement type *<select name="engagement" required defaultValue=""><option value="" disabled>Select format</option><option>Keynote / talk</option><option>Panel / fireside chat</option><option>Technical workshop</option><option>Guest lecture</option><option>Podcast / interview</option><option>Other</option></select></label>
          <label>Location / delivery<select name="location" defaultValue=""><option value="">Select format</option><option>In person</option><option>Virtual</option><option>Hybrid</option><option>Not yet decided</option></select></label>
          <label className="speaking-wide">Audience<input name="audience" placeholder="Who is attending? Estimated audience size, if known." maxLength={180} /></label>
          <label className="speaking-wide">Topic of interest<select name="topic" defaultValue=""><option value="">Select a topic</option><option>Agentic CyberOps</option><option>Engineering accountable AI</option><option>Technology access & opportunity</option><option>Other / let’s discuss</option></select></label>
          <label className="speaking-wide">Budget (optional)<input name="budget" placeholder="Honorarium, travel support or budget range" maxLength={120} /></label>
          <label className="speaking-wide">Anything else to know?<textarea name="details" rows={4} maxLength={800} placeholder="Event goals, session length, venue or other requirements." /></label>
        </div>
        <p className="speaking-form-note">Your details stay in this browser. Preparing a request creates an email draft; you review it and send it from your email app. Please don’t include sensitive information.</p>
        <button className="speaking-primary" type="submit">Prepare speaking request <ArrowUpRight size={17} aria-hidden="true"/></button>
      </form>
      {draft && <section className="speaking-draft" aria-label="Prepared request" aria-live="polite">
        <h3><Check size={20} aria-hidden="true" /> Your draft is ready.</h3>
        <p>Nothing has been sent yet. Open your email app, review the message, and send it to Louis.</p>
        <div className="speaking-draft-actions"><a href={draft.href} className="speaking-primary"><Mail size={17} aria-hidden="true"/> Open email draft</a><button type="button" className="speaking-secondary" onClick={copy}><Copy size={16} aria-hidden="true"/> {copied ? "Copied" : "Copy request"}</button></div>
        {copyFailed && <p role="status">Copy was unavailable. You can select the draft below and copy it manually.</p>}
        <details><summary>Review request details</summary><pre>To: {recipient}{"\n"}Subject: {draft.subject}{"\n\n"}{draft.body}</pre></details>
      </section>}
      <p className="speaking-direct">Prefer email? <a href={`mailto:${recipient}?subject=Speaking%20%26%20event%20engagement%20inquiry`}>Contact Louis directly.</a></p>
    </div>
  );
}
