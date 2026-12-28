import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mic2, Users, Presentation } from "lucide-react";
import SpeakingRequest from "./speaking-request";

export const metadata: Metadata = {
  title: "Speaking & Event Engagements",
  description: "Request Louis Arnold for a keynote, technical workshop, panel or conversation about agentic cyber operations, responsible AI and technology access.",
  alternates: { canonical: "https://www.louarnold.com/speaking" },
  openGraph: { title: "Speaking & Event Engagements | Louis Arnold", description: "Engineering, AI and the people technology serves.", url: "https://www.louarnold.com/speaking", type: "website" },
};

const formats = [
  { icon: Mic2, name: "Talks & keynotes", description: "A focused perspective on the future of technology and the decisions shaping it." },
  { icon: Users, name: "Panels & conversations", description: "A practitioner's perspective on engineering, responsible AI and its impact on people." },
  { icon: Presentation, name: "Technical workshops", description: "Hands-on learning that helps builders move from concepts to working systems." },
];

const topics = [
  { number: "01", category: "ENGINEERING", title: "Agentic CyberOps", description: "How to move from an alert to an evidence-backed analyst decision, with AI agents that work within clear technical and human boundaries." },
  { number: "02", category: "FUTURISM", title: "Engineering accountable AI", description: "What it takes to build observable, reliable AI systems that preserve human agency and make their decisions open to scrutiny." },
  { number: "03", category: "ADVOCACY", title: "Technology access & opportunity", description: "How technical literacy, community investment and pathways into engineering can expand who gets to participate in the next wave of technology." },
];

export default function SpeakingPage() {
  return (
    <div className="container inner speaking-page">
      <section className="speaking-hero">
        <div>
          <div className="section-code">SPEAKING / EVENT ENGAGEMENTS</div>
          <h1 className="page-title">Ideas worth <em>sharing.</em></h1>
          <p className="page-summary">I speak about engineering, artificial intelligence and the people technology serves. I welcome opportunities to bring practical ideas, thoughtful discussion and hands-on learning to your audience.</p>
          <a className="speaking-primary" href="#request">Request an engagement <ArrowUpRight size={17} aria-hidden="true" /></a>
          <div className="speaking-hero-note">Conferences · Industry events · Community programs · Universities</div>
        </div>
        <aside className="speaking-portrait">
          <img className="profile-portrait" src="/images/louis-arnold-headshot-polished.webp" alt="Portrait of Louis Arnold" width={840} height={1050} loading="eager" decoding="async" />
          <div><strong>Louis Arnold</strong><span>ENGINEER · FUTURIST · MAVERICK · ADVOCATE</span></div>
          <Link href="/about" className="text-link">Speaker background <ArrowUpRight size={13} aria-hidden="true" /></Link>
        </aside>
      </section>

      <section className="speaking-topics" aria-labelledby="topics-heading">
        <div className="section-code">01 / PROPOSED TOPICS</div>
        <h2 id="topics-heading">What we can explore together.</h2>
        <div className="speaking-topic-grid">
          {topics.map(topic => (
            <article key={topic.number}>
              <div className="speaking-topic-meta"><span>{topic.number}</span><span>{topic.category}</span></div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </article>
          ))}
        </div>
        <div className="speaking-formats" aria-label="Event formats">
          {formats.map(({ icon: Icon, name, description }) => (
            <article key={name}><Icon size={23} strokeWidth={1.5} aria-hidden="true"/><div><h3>{name}</h3><p>{description}</p></div></article>
          ))}
        </div>
      </section>

      <section id="request" className="speaking-request-section" aria-labelledby="request-heading">
        <aside className="speaking-request-intro">
          <div className="section-code">02 / REQUEST AN ENGAGEMENT</div>
          <h2 id="request-heading">Let’s discuss your event.</h2>
          <p>Tell me about your audience and what you hope they’ll take away. I’ll review the opportunity and follow up directly to discuss availability, scope and next steps.</p>
          <div className="speaking-process"><span>01 / Share your event</span><span>02 / Discuss the details</span><span>03 / Confirm the engagement</span></div>
          <p className="content-note">Submitting a request does not confirm availability or a booking.</p>
        </aside>
        <SpeakingRequest />
      </section>
    </div>
  );
}
