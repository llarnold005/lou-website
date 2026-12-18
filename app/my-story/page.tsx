import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Story",
  description: "Louis Arnold on growing up in Birmingham, a $12-an-hour help desk job, and the question that opened a door into cybersecurity.",
};

export default function MyStory() {
  return (
    <article className="container inner prose" style={{ maxWidth: 740 }}>
      <div className="section-code">MY STORY / LOUIS ARNOLD</div>
      <h1 className="page-title" style={{ fontSize: "clamp(44px, 7vw, 86px)", letterSpacing: "-0.055em" }}>
        Could I just <em>sit in?</em>
      </h1>
      <p className="lead">I had three months to find another job. I walked into the office of the chief information security officer at Hibbett Sports and asked if I could come to a meeting.</p>
      <p>What I wanted was a career in cybersecurity. What I knew how to ask for was a seat in the room where people did the work.</p>
      <p>It took me a long time to get comfortable being the person in the room who didn’t understand.</p>

      <h2>What I got wrong about myself</h2>
      <p>Growing up in inner-city Birmingham, Alabama, I felt like there were tools you needed to be smart and somehow I’d missed the day they handed them out.</p>
      <p>At Ramsay High School, I struggled to grasp the material. I struggled again at the University of Alabama. My grades were low, and I made a mistake that stuck with me for years. I took <em>I don’t get this</em> and turned it into <em>I’m not smart enough to get this.</em></p>
      <p>During my junior year, I deployed to Afghanistan with the Army National Guard. I came back and finished my degree in 2017. I wish I could tell you that graduating settled the question of whether I was smart enough. It didn’t.</p>

      <h2>The drive back to Alabama</h2>
      <p>After college, I landed a comfortable job as a government contractor in Houston. One lonely night in my apartment, I finally sat down to do something about the career in tech I kept thinking about.</p>
      <p>I started studying and earned my CompTIA Security+ certification. Then I left that job, packed a U-Haul and drove back to Alabama for a three-month contract helping Hibbett Sports stores troubleshoot their cash registers.</p>
      <p><strong>Twelve dollars an hour.</strong> When those three months were up, I’d be out of work unless I found something else.</p>
      <p>My faith kept me going on the days I second-guessed myself. I had a vision for the work I wanted to do, and it gave those mornings a purpose.</p>
      <p>So I walked into that office. I told him where I wanted to go and asked if I could sit in on his team’s meetings. I’d even come in early to run vulnerability scans before my help desk shift.</p>
      <p>For years I’d been embarrassed by how much I didn’t know. Now I was telling the most senior security person in the company exactly what I needed help learning.</p>
      <p>He introduced me to my next boss at RxBenefits. I started there as a help desk analyst. On my birthday, I got promoted to security administrator.</p>

      <h2>What I still practice</h2>
      <p>Today I’m a Vice President and Lead Cybersecurity Engineer at JPMorgan Chase, helping pioneer how the nation’s largest bank protects its software-as-a-service (SaaS) applications.</p>
      <p>I still get things wrong. When I do, I come back to three questions.</p>
      <div style={{ borderBlock: "1px solid var(--line)", paddingBlock: 12 }}>
        <p><strong style={{ color: "var(--blue)" }}>Relentlessness</strong><br />What can I try differently tomorrow?</p>
        <p><strong style={{ color: "var(--blue)" }}>Curiosity</strong><br />What’s one thing I want to understand, and who could show me?</p>
        <p><strong style={{ color: "var(--blue)" }}>Courage</strong><br />What’s the smallest honest request I can make of that person today?</p>
      </div>
      <p>In January 2027, I’ll start a master’s in computer science at Delaware State University. I chose the theory track because I want to understand the math behind AI.</p>
      <p>Somewhere in that first semester, I’m going to be sitting in a classroom thinking, <em>I don’t get this.</em></p>
      <p>This time, I know what to do. I’ll raise my hand.</p>
      <Link className="text-link" href="/contact">Tell me what you’re learning →</Link>
    </article>
  );
}
