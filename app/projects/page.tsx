import type { Metadata } from "next";
import ProjectShowcase from "./project-showcase";

export const metadata: Metadata = {
  title: "Projects — Independent Engineering",
  description: "Explore The Resistance and The Watchers: two complementary projects at the intersection of AI and cybersecurity."
};

export default function Projects() {
  return (
    <div className="container inner portfolio-showcase">
      <div className="section-code">WAVFRONT / SELECTED ENGINEERING</div>
      <h1 className="page-title">Built with <em>purpose.</em></h1>
      <p className="page-summary">Two complementary initiatives at the intersection of artificial intelligence and cybersecurity. Explore the mission, the concept and the system architecture behind each project.</p>
      <ProjectShowcase />
      <p className="showcase-note">Independent engineering initiatives in development. Architecture panels illustrate the target designs, not fully deployed systems.</p>
    </div>
  );
}
