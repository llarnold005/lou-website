import type { Metadata } from "next";
import Link from "next/link";
import ProjectShowcase from "./project-showcase";
import { RepositoryAccess } from "./repository-access";
import { WatchersArchitecture, WatchersProductBrief } from "./watchers-overview";

export const metadata: Metadata = {
  title: "Projects — The Watchers & The Resistance",
  description: "Explore The Watchers, an evidence-first agentic cyber operations platform in development, its product vision and high-level architecture, and The Resistance."
};

export default function Projects() {
  return (
    <div className="container inner portfolio-showcase">
      <div className="section-code">WAVFRONT / SELECTED ENGINEERING</div>
      <h1 className="page-title">Built with <em>purpose.</em></h1>
      <p className="page-summary">Building intelligent, secure systems from first principles. My flagship project, The Watchers, explores how AI can help security teams investigate evidence without surrendering human judgment.</p>
      <section className="watchers-feature" aria-labelledby="featured-watchers">
        <div className="watchers-feature-copy">
          <span className="watchers-label">FLAGSHIP PROJECT / AI FOR SECURITY</span>
          <h2 id="featured-watchers">The Watchers<span>.</span></h2>
          <h3>Evidence before action.</h3>
          <p>Security operations, reimagined around reliable data, traceable detection and responsible AI-assisted investigation.</p>
          <div className="watchers-actions"><Link className="solid-link" href="/projects/the-watchers">Explore The Watchers →</Link><Link className="watchers-secondary" href="/projects/the-watchers#agent">The Watchers Agent ↗</Link><a className="watchers-secondary" href="#repository-access">Request GitHub access ↗</a></div>
        </div>
        <div className="watchers-feature-status">
          <span className="watchers-label">ENGINEERING SYSTEM / IN DEVELOPMENT</span>
          <div><span>01</span><strong>Simulation lab</strong><small>Mock telemetry · Wazuh lab</small></div>
          <div><span>02</span><strong>The Watchers Core</strong><small>Java · Spring Boot · PostgreSQL</small></div>
          <div><span>03</span><strong>The Watchers Agent</strong><small>Python · FastAPI · foundation initialized</small></div>
          <div><span>04</span><strong>Human governance</strong><small>Planned review and policy gates</small></div>
        </div>
      </section>
      <WatchersArchitecture/>
      <WatchersProductBrief compact/>
      <section className="watchers-related" aria-label="Engineering portfolio">
        <div className="section-code">03 / EXPLORE THE PORTFOLIO</div>
        <h2>AI for security. Security for AI.</h2>
        <ProjectShowcase/>
        <p className="showcase-note">Independent engineering initiatives in development. Architecture panels illustrate target designs, not fully deployed systems.</p>
      </section>
      <RepositoryAccess/>
    </div>
  );
}
