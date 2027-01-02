import type { Metadata } from "next";
import Link from "next/link";
import { WatchersArchitecture, WatchersProductBrief } from "../watchers-overview";

export const metadata: Metadata = {
  title: "The Watchers — Agentic Cyber Operations & Intelligence",
  description: "An evidence-first security operations engineering project: Java detection core, PostgreSQL evidence, and a planned Python investigation agent for human-governed decisions."
};

export default function Watchers() {
  return (
    <div className="container inner resistance watchers-detail">
      <Link className="text-link" href="/projects">← All projects</Link>
      <div className="section-code" style={{marginTop:24}}>WAVFRONT / FLAGSHIP ENGINEERING PROJECT</div>
      <h1 className="page-title">The Watchers.<br/><em>Evidence before action.</em></h1>
      <p className="page-summary">An agentic cyber operations and intelligence platform in development. The mission is to give security analysts trustworthy context for decisions, not replace them.</p>
      <p className="watchers-status-note">IN ACTIVE DEVELOPMENT · SYNTHETIC LAB DATA · NOT A PRODUCTION PRODUCT</p>
      <WatchersArchitecture/>
      <WatchersProductBrief/>
      <section className="res-section watchers-agent" id="agent">
        <div className="section-code">03 / THE WATCHERS AGENT</div>
        <h2>Intelligence with boundaries.</h2>
        <div className="watchers-agent-intro"><div>
          <p className="page-summary">A separate Python and FastAPI service is the foundation for an investigation agent that will help analysts turn a detection into an evidence-backed triage recommendation.</p>
          <p className="res-copy-light">The Java core remains the source of truth. The agent is designed to operate after detection, with scoped read-only tools and explicit checks for missing or conflicting evidence.</p>
          <a className="text-link" href="https://github.com/WavFront/the-watchers-agent" target="_blank" rel="noopener noreferrer">The Watchers Agent on GitHub ↗</a>
          <p className="showcase-note">Private repository. Code access requires an approved invitation.</p>
        </div><div className="watchers-agent-panel">
          <span className="watchers-label">PLANNED INVESTIGATION LOOP</span>
          <ol><li><strong>Receive an alert</strong><span>Start with a deterministic detection.</span></li><li><strong>Retrieve context</strong><span>Use scoped evidence tools.</span></li><li><strong>Draft a finding</strong><span>Cite source events; flag what is unknown.</span></li><li><strong>Validate and defer</strong><span>Check citations; route to an analyst for review.</span></li></ol>
        </div></div>
        <div className="watchers-example">
          <span className="section-code">ILLUSTRATIVE LAB SCENARIO / NOT A LIVE DEMO</span>
          <h3>A suspicious sign-in appears.</h3>
          <p>The core produces a traceable alert. The proposed agent gathers authentication and related access evidence, then creates a structured brief with citations and gaps. If evidence is insufficient, it defers rather than guessing. An analyst decides what happens next.</p>
        </div>
      </section>
      <section className="res-section" id="progress">
        <div className="section-code">04 / ENGINEERING PROGRESS</div>
        <h2>What exists. What comes next.</h2>
        <div className="watchers-progress">
          <article><span className="watchers-current">IMPLEMENTED IN SOURCE</span><h3>Simulation &amp; detection core</h3><p>Local mock telemetry lab; Java 21 and Spring Boot ingestion, normalization, PostgreSQL persistence, deterministic identity detections, alert retrieval, and source-linked evidence. Tests cover detection and replay scenarios.</p></article>
          <article><span className="watchers-current">INITIALIZED</span><h3>Agent service foundation</h3><p>Separate Python 3.12 / FastAPI service with health endpoint, configuration and health test. Investigation logic and model orchestration are not implemented yet.</p></article>
          <article><span className="watchers-planned">NEXT / PLANNED</span><h3>Evidence-grounded investigation</h3><p>Build scoped context retrieval, structured findings, citation validation, abstention for missing evidence, evaluation fixtures, and analyst approval. Any response testing will be simulated.</p></article>
        </div>
        <p className="showcase-note">Source reviewed January 2027. No production deployment, live containment, benchmark results or commercial availability claimed.</p>
      </section>
      <section className="res-section" id="technical-review">
        <div className="section-code">05 / TECHNICAL REVIEW</div>
        <h2>Explore the engineering.</h2>
        <p className="res-copy-light">The Watchers is an independent WavFront project using synthetic scenarios. Repositories are private while development continues; access is reviewed individually.</p>
        <div className="res-grid two">
          <div><h3>Repository access</h3><p>Review the engineering vision, and request access with your GitHub username and purpose.</p><a className="text-link" href="https://github.com/orgs/WavFront/repositories" target="_blank" rel="noopener noreferrer">WavFront on GitHub ↗</a></div>
          <div><h3>Discuss the project</h3><p>Interested in reliable SOC engineering, evidence-led investigations or responsible agentic systems?</p><Link className="solid-link" href="/contact">Request a technical conversation →</Link></div>
        </div>
      </section>
      <section className="res-cta"><div className="section-code">RELATED INITIATIVE / SECURITY FOR AI</div><h2>Securing the AI era.</h2><p>Explore The Resistance, a complementary initiative focused on the security and accountability of enterprise AI agents.</p><Link className="solid-link" href="/projects/the-resistance">Explore The Resistance →</Link></section>
    </div>
  );
}
