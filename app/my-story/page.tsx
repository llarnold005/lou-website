import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Could I Just Sit In? | My Story",
  description: "Louis Arnold reflects on growing up in Birmingham, leaving Houston for a $12-an-hour job, and learning to ask for a seat in the room.",
};

export default function MyStory() {
  return (
    <article className="container inner prose" style={{ maxWidth: 720 }}>
      <header>
        <div className="section-code">MY STORY / PERSONAL ESSAY</div>
        <h1 className="page-title" style={{ fontSize: "clamp(44px, 7vw, 86px)", letterSpacing: "-0.055em" }}>
          Could I just <em>sit in?</em>
        </h1>
        <p className="lead">I left a comfortable job in Houston, packed a U-Haul and drove back to Alabama to make $12 an hour. The job came with an expiration date.</p>
        <div style={{ borderBlock: "1px solid var(--line)", paddingBlock: 16, marginBottom: 32, fontSize: 14 }}>By <strong>Louis Arnold</strong> &nbsp; · &nbsp; 7 min read</div>
      </header>

      <p>Three months. That’s how long my contract at Hibbett Sports was supposed to last. If I couldn’t find work by the time it ended, I’d be unemployed. And I’d have a hard time explaining how a college degree, a deployment to Afghanistan and a perfectly good job in Texas had led me right back home to Alabama, answering calls about cash registers.</p>
      <p>It’s easy to tell this story now. I know who I met at Hibbett. I know where that introduction took me. I even know what day I got my first promotion into cybersecurity, because it happened on my birthday.</p>
      <p>The guy driving the U-Haul knew none of that.</p>
      <p>He was still trying to figure out whether he was smart enough to do the work he’d just rearranged his whole life to pursue.</p>

      <h2>The things you start to believe about yourself</h2>
      <p>I grew up in inner-city Birmingham, Alabama. As a kid, I had this feeling that there were certain tools you needed to be intelligent, and somehow I’d missed the day they handed them out.</p>
      <p>At Ramsay High School, I’d sit through a lesson and still have trouble grasping the material. Maybe you know that feeling. The person teaching has moved on, the people around you seem ready to go with them, and you’re still trying to work out what happened two steps back. By the time you figure out how to phrase your question, you’d have to ask everybody to go back with you.</p>
      <p>That’s a lonely place to be in a room full of people.</p>
      <p>I carried that feeling with me to the University of Alabama. My grades were low there, too. Somewhere along the way, I got into the habit of answering a much bigger question than any professor had asked me. I’d get a grade back on one piece of work and use it to decide how far I could go in life.</p>
      <p>During my junior year, I deployed to Afghanistan with the Army National Guard. I served as a combat engineer sergeant. When I came home, I still had a degree to finish, and the academic struggles I’d had before I left were waiting for me.</p>
      <p>Looking back, I’m struck by how differently I judged myself in those two parts of my life. I could give myself credit for taking on responsibility as a soldier. In a classroom, I could forget every difficult thing I’d ever done the minute I felt lost.</p>
      <p>In 2017, I graduated with a bachelor’s degree in criminology and a minor in cyber criminology. I’m proud of that degree. I know how many reasons I had to wonder if I’d ever finish it.</p>

      <h2>One lonely night in Houston</h2>
      <p>After graduation, I moved to Houston and went to work as a government contractor. It was a comfortable job, the kind you feel fortunate to have coming out of college. Pretty quickly, I realized I wanted a career in technology.</p>
      <p>There’s an awkwardness to finally getting some stability and then admitting you want something else. I’d spent years trying to get through school so I could get a good job. Now I had one. How much sense did it make to start over?</p>
      <p>I think often about one lonely night in my Houston apartment. That’s where I began studying for what would become my first real step into the industry, the CompTIA Security+ certification.</p>
      <p>There’s something funny about that. Given the freedom to spend my evenings any way I wanted, after all the trouble I’d had in school, I chose to study.</p>
      <p>This time I could see where I wanted the material to take me. I wanted to understand how somebody could get into a system, how you’d know they were there and what you could do to protect the people who depended on it. When something didn’t make sense, I had a reason to go back those two steps.</p>
      <p>I earned my Security+. The opportunity I found to get my foot in the door was a temporary contract on the point-of-sale help desk at Hibbett Sports. So I packed up and made that drive.</p>
      <p>My faith carried me through the uncertainty of that decision. I had a vision for the kind of work I wanted to do and a sense of purpose about pursuing it. I also needed a paycheck when those three months were up. All of that was true at the same time.</p>

      <h2>Before my shift started</h2>
      <p>My job was to help people in Hibbett stores when they had trouble with their registers. If you’ve ever stood in a checkout line while a register was down, you can appreciate how badly the person on the other end of that call needed somebody to listen, figure out what had happened and help them get moving again.</p>
      <p>Meanwhile, the people doing the work I wanted to learn were right there at the same company. I had spent my own time in Houston studying the kinds of problems they dealt with every day. Now I had a question I couldn’t answer from a study guide. How did a real security team decide what deserved its attention first?</p>
      <p>I walked into the office of Hibbett’s chief information security officer. I told him about my plans to break into cybersecurity and asked if I could sit in on meetings with his team. I wanted to listen to how they talked through problems. I was willing to come in early, too. Before my regular help desk duties began, I’d run vulnerability scans to help identify weaknesses in the company’s systems.</p>
      <p>Of everything I told him, the hardest part for me was admitting how much I still needed to learn. I’d spent years feeling embarrassed about being the person who needed somebody to go back and explain something. Here I was volunteering to be that person in a room full of experts.</p>
      <p>And somebody made room for me.</p>
      <p>He introduced me to the man who would become my next boss at RxBenefits. My new title there was Help Desk Analyst.</p>
      <p>Yes, the help desk again.</p>
      <p>I like to leave that part in. Otherwise, it sounds as if I walked into an executive’s office, said the right words and walked out with a career in security. I went to work on another help desk. Then, on my birthday, RxBenefits promoted me to Security Administrator. For the first time, the work I’d been coming in early to learn was my job.</p>

      <h2>Going back two steps</h2>
      <p>At Viva Health, I worked on securing cloud infrastructure and controlling who could access it. At BlockFi, I wrote software to automate security work. Today I’m a Vice President and Lead Cybersecurity Engineer at JPMorgan Chase, where I’m helping pioneer how the nation’s largest bank protects its software-as-a-service applications.</p>
      <p>One problem I work on today might sound familiar. Imagine several security tools flagging the same issue in slightly different ways. How do you figure out which warnings belong together, which ones matter most and whether anyone has actually fixed the problem? Years after I asked to sit in on those meetings, I’m building systems to help security teams decide what needs their attention first.</p>
      <p>I have names now for three things I was learning to do back then. <strong>Relentlessness</strong> was giving myself another shot at learning something after years of poor grades. <strong>Curiosity</strong> took me from studying for an exam to wanting to see how people made decisions on the job. <strong>Courage</strong> was letting somebody who could tell me no hear how badly I wanted a chance.</p>
      <p>I still mess up. Sometimes I catch myself doing the same thing I did at Ramsay, taking too long to ask a question because I think I should already know the answer. These days, I try to catch myself sooner. I go back to the last part I understood and ask someone to walk me through what happened next.</p>
      <p>If you’re sitting in your own version of that Houston apartment, you can keep your job and leave the U-Haul where it is. Think of one thing you’d like to know how to do. Find somebody who does it well. Ask if you can watch them do it once, and offer to take a small piece of the work off their hands. Give yourself a chance to find out what you can learn before you decide what you’re capable of.</p>
      <p>In January 2027, I’ll start a master’s degree in computer science at Delaware State University, a historically Black university. I chose the theory track because I want to understand the mathematics behind artificial intelligence.</p>
      <p>Of all the things I could tell that kid at Ramsay about how his life turned out, I think this is the one he’d have the hardest time believing. We’re going back to school. On purpose.</p>
      <p>And if I’m two steps behind when the professor moves on, I’ll raise my hand. I know how lonely it can feel to be sitting there with a question. I wonder who else in the room will be glad somebody asked.</p>
      <Link className="text-link" href="/contact">Tell me what you’re learning →</Link>
    </article>
  );
}
