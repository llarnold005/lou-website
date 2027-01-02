import Link from "next/link";

const flow = [
  {title:"Collect", detail:"Synthetic identity and security events", status:"Lab available"},
  {title:"Normalize & detect",detail:"Java core · consistent events and rules",status:"Core implemented"},
  {title:"Preserve evidence",detail:"PostgreSQL · alerts tied to source events",status:"Core implemented"},
  {title:"Investigate",detail:"Python agent · retrieve, reason, cite",status:"Planned"},
  {title:"Decide",detail:"Analyst review · approve or defer",status:"Planned"},
];

export function WatchersArchitecture() {
  return <figure className="watchers-architecture" id="architecture" aria-labelledby="architecture-heading">
    <figcaption className="watchers-architecture-head">
      <div><span className="watchers-label">01 / SYSTEM AT A GLANCE</span><h2 id="architecture-heading">From signal to decision.</h2></div>
      <span className="watchers-label">TARGET WORKFLOW</span>
    </figcaption>
    <ol className="watchers-flow">
      {flow.map((step,i)=><li key={step.title} className={i>2?"watchers-flow-planned":""}>
        <span className="watchers-index">0{i+1}</span>
        <strong>{step.title}</strong><p>{step.detail}</p><small>{step.status}</small>
      </li>)}
    </ol>
    <div className="watchers-boundary"><span>CONTROL BOUNDARY</span><p>The planned agent reads scoped evidence through APIs. It does not own the data, invent evidence, or authorize response.</p></div>
    <p className="watchers-footnote">Conceptual architecture; components are at different stages of development. Full integration and operational response are not yet demonstrated.</p>
  </figure>;
}

export function WatchersProductBrief({compact=false}:{compact?:boolean}) {
  return <section id="product-brief" className="watchers-brief" aria-labelledby="product-heading">
    <span className="section-code">02 / PRODUCT BRIEF</span>
    <h2 id="product-heading">Give analysts the context to act.</h2>
    <div className="watchers-brief-grid">
      <article><span>01 / PROBLEM</span><h3>Too much noise. Too little context.</h3><p>Security teams must piece together scattered events before they can understand an alert. That takes time and makes investigations inconsistent.</p></article>
      <article><span>02 / PRODUCT</span><h3>Evidence-first agentic triage.</h3><p>The Watchers is a security operations platform designed to turn telemetry into traceable alerts, then help analysts investigate using relevant evidence and a bounded AI agent.</p></article>
      <article><span>03 / VALUE</span><h3>Faster, defensible decisions.</h3><p>Reduce repetitive evidence gathering, surface missing context, and preserve human authority over consequential actions. These are intended outcomes, not measured results.</p></article>
    </div>
    {compact&&<Link className="text-link" href="/projects/the-watchers#agent">Explore the agent and engineering roadmap →</Link>}
  </section>;
}
