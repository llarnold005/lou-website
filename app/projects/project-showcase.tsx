"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const projects = [
  {
    id: "resistance", number: "02", name: "The Resistance", label: "SECURITY FOR AI",
    tagline: "We cannot secure what we cannot observe.",
    concept: "Making AI actions visible, understandable and investigable.",
    description: "Connect agent identity, tool calls, authorization and execution outcomes into evidence that security teams can use.",
    architecture: [
      ["Agent activity", "Tools, identities, permissions"],
      ["Security telemetry", "Collection and event context"],
      ["Intelligence layer", "Normalization and detections"],
      ["AI investigator", "Evidence-linked findings"]
    ],
    href: "/projects/the-resistance"
  },
  {
    id: "watchers", number: "01", name: "The Watchers", label: "AI FOR SECURITY",
    tagline: "Evidence before action.",
    concept: "Intelligence for the modern security operations center.",
    description: "Transform fragmented security telemetry into deterministic alerts, bounded AI investigations and human-governed response.",
    architecture: [
      ["Security telemetry", "Identity, endpoint, cloud, network"],
      ["Java core", "Ingestion, storage and detection"],
      ["Python agent (planned)", "Scoped evidence retrieval"],
      ["Human governance (planned)", "Policy, approval and response"]
    ],
    href: "/projects/the-watchers"
  }
];

const views = ["Identity", "Concept", "Architecture"];

function ProjectWidget({ project }: { project: typeof projects[number] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (paused || hover || focused || reduced) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % views.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused, hover, focused, reduced]);
  return (
    <article className={"showcase-card showcase-" + project.id} aria-label={project.name}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
      <header className="showcase-top"><span>{project.number} / {project.label}</span><span>IN DEVELOPMENT</span></header>
      <div className="showcase-window">
        <div className="showcase-track" style={{transform: "translateX(-" + active * 100 + "%)"}}>
          <div className="showcase-slide showcase-identity" aria-hidden={active !== 0}>
            <div className="showcase-orbit" aria-hidden="true"><i/><i/><i/></div>
            <span className="showcase-kicker">INDEPENDENT ENGINEERING</span>
            <h2>{project.name}<span>.</span></h2>
            <p>{project.tagline}</p>
          </div>
          <div className="showcase-slide showcase-concept" aria-hidden={active !== 1}>
            <span className="showcase-kicker">THE CONCEPT</span>
            <h3>{project.concept}</h3><p>{project.description}</p>
          </div>
          <div className="showcase-slide showcase-architecture" aria-hidden={active !== 2}>
            <span className="showcase-kicker">TARGET ARCHITECTURE</span>
            <div className="showcase-flow">{project.architecture.map(([title, detail], i) => <div className="showcase-node" key={title}><span className="showcase-node-index">0{i+1}</span><div><strong>{title}</strong><small>{detail}</small></div></div>)}</div>
          </div>
        </div>
      </div>
      <div className="showcase-controls" role="group" aria-label={project.name + " panel controls"}>
        {views.map((view, i) => <button key={view} type="button" aria-pressed={active === i} onClick={() => {setActive(i);setPaused(true);}}>{view}</button>)}
        {!reduced && <button className="showcase-pause" type="button" onClick={() => setPaused(p => !p)}>{paused ? "Play" : "Pause"}</button>}
      </div>
      <div className="showcase-bottom"><span>{project.name}</span><Link href={project.href} className="showcase-link">Explore project</Link></div>
    </article>
  );
}

export default function ProjectShowcase() {
  return <div className="showcase-grid">{[projects[1], projects[0]].map(project => <ProjectWidget key={project.id} project={project}/>)}</div>;
}
