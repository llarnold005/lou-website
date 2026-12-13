import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Watchers — Agentic Cyber Operations & Intelligence",
  description: "An independent SOC engineering prototype exploring reliable security telemetry, evidence-backed AI investigations, and human-governed response.",
};

const stages = [
  ["01", "Ingest & validate", "Source-reviewed Java 21 and Spring Boot REST APIs, typed security events, request validation, and an in-memory event store."],
  ["02", "Normalize & persist", "Composite identity and sequential deduplication are implemented at the repository layer. Atomic replay handling and durable PostgreSQL storage are in development or planned."],
  ["03", "Detect & investigate", "Planned deterministic correlation rules, scoped evidence APIs, and a bounded Python investigation agent that produces traceable findings."],
  ["04", "Authorize & respond", "Planned independent policy checks, human approval, simulated response, verification, and case audit. No autonomous containment is implemented."],
];

export default function Watchers() {
  return (
    <div className="container inner resistance">
      <Link className="text-link" href="/projects"> All projects</Link>
      <div className="section-code" style={{marginTop:24}}>WAVFRONT / INDEPENDENT ENGINEERING</div>
      <h1 className="page-title">The Watchers.<br/><em>Evidence before action.</em></h1>
      <p className="page-summary">Agentic Cyber Operations &amp; Intelligence. Building an evidence-driven security operations workflow that combines reliable data engineering with AI-assisted investigation and human accountability.</p>
      <p className="content-note">Engineering prototype · In active development · Synthetic telemetry only</p>

      <section className="project-box">
        <div className="project-status"><span>THE MISSION</span><span> IN DEVELOPMENT</span></div>
        <h2>AI FOR SECURITY<span>.</span></h2>
        <p className="project-tagline">Evidence first. Intelligence second. Human judgment always.</p>
        <p className="res-copy">Security teams face fragmented identity, endpoint, cloud and network telemetry. Investigation requires more than an alert: analysts must reconstruct context, determine whether evidence supports a conclusion, and justify every response. The Watchers explores an auditable workflow that helps analysts assemble and reason over evidence without treating a model as an unquestionable authority.</p>
        <p className="res-copy">Where The Resistance explores security for AI agents, The Watchers explores AI for security operations. These are complementary, independent engineering initiatives.</p>
      </section>

      <section className="res-section">
        <div className="section-code">01 / SYSTEM DESIGN</div>
        <h2>From security events to accountable decisions.</h2>
        <p className="res-copy-light">The target architecture separates authoritative Java services from planned Python-based investigation workloads. The agent will access scoped evidence APIs rather than directly accessing databases or unrestricted response tools.</p>
        <div className="res-grid two">{stages.map(([number,title,description]) => <div key={number}><small>{number}</small><h3>{title}</h3><p>{description}</p></div>)}</div>
      </section>

      <section className="res-section">
        <div className="section-code">02 / ENGINEERING PROGRESS</div>
        <h2>Building the reliable data foundation.</h2>
        <div className="res-grid two">
          <div><h3>Implemented in source</h3><p>Java 21, Spring Boot, Maven, typed event and alert models, Bean Validation, REST ingestion and retrieval, layered service/repository architecture, composite event identity, and repository-level sequential duplicate suppression. Automated unit and MVC tests are present.</p></div>
          <div><h3>In development</h3><p>Thread-safe coordination across primary storage and identity indexes, consistent replay responses, and preservation of original evidence. The current lab is in-memory and not a production deployment. Latest build results have not been independently verified for publication.</p></div>
          <div><h3>Planned platform capabilities</h3><p>PostgreSQL persistence, normalization, deterministic detection, controlled evidence retrieval, Python-based investigation, structured findings, evidence validation, human authorization, simulated response, and case audit.</p></div>
          <div><h3>Engineering goals</h3><p>Reduce manual evidence gathering, increase investigation consistency, evaluate detection quality, and make decisions auditable. These are design objectives, not measured performance claims.</p></div>
        </div>
      </section>

      <section className="res-section">
        <div className="section-code">03 / ILLUSTRATIVE SOC WORKFLOW</div>
        <h2>Investigate identity compromise with evidence.</h2>
        <div className="res-example"><small>PLANNED LAB SCENARIO / FICTIONAL</small><h3>A suspicious login is followed by unexpected resource access.</h3><p>A deterministic rule produces an alert. The proposed investigator retrieves authentication history and resource-access evidence, assesses context and identifies missing information. A validated finding cites actual event identifiers. Any proposed containment is subject to independent policy and authorized human approval; the lab uses simulated actions only.</p></div>
      </section>

      <section className="res-section">
        <div className="section-code">04 / TECHNICAL REVIEW</div>
        <h2>Explore the engineering.</h2>
        <p className="res-copy-light">The Watchers is an independent WavFront project. The repositories are private while the architecture matures. Access is reviewed individually for technical review or collaboration. No employer-confidential information, customer data, live containment, or commercial availability is represented here.</p>
        <div className="res-grid two">
          <div><h3>Repository access</h3><p>View the WavFront organization and request access with your GitHub username and purpose.</p><a className="text-link" href="https://github.com/orgs/WavFront/repositories" target="_blank" rel="noopener noreferrer">WavFront on GitHub </a></div>
          <div><h3>Discuss the project</h3><p>Interested in SOC engineering, reliable security data pipelines or evidence-grounded agentic systems?</p><Link className="solid-link" href="/contact">Request a technical conversation </Link></div>
        </div>
      </section>
      <section className="res-cta"><div className="section-code">RELATED INITIATIVE</div><h2>Securing the AI era.</h2><p>Explore The Resistance, a complementary security-for-AI initiative.</p><Link className="solid-link" href="/projects/the-resistance">Explore The Resistance </Link></section>
    </div>
  );
}
