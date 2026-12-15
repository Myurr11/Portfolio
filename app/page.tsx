import type { CSSProperties } from "react";
import ProjectList from "@/components/ProjectList";

const projects = [
  { tag: "Mobile app · Aug 2026", name: "Petliva", href: "#", stack: "React Native · Expo Router · TypeScript · Supabase · Zustand",
    desc: "Pet-care app with a 7-step onboarding, dual dry/wet food-tracking rings, 7-day insight charts, a vet module and a food inventory that estimates days of stock left." },
  { tag: "Live client app · Feb–Mar 2026", name: "Salon Management System", href: "#", stack: "React Native · TypeScript · Supabase",
    desc: "Runs daily operations for a real salon business with 2–3 branches and 5 staff: billing, inventory, attendance, appointments, credits and revenue dashboards." },
  { tag: "Full-stack web app · Nov 2024 – Jan 2025", name: "College Complaint & Suggestion Portal", href: "#", stack: "React · Firebase Auth · Firestore · Chart.js · Tailwind CSS · React Router",
    desc: "Led a team building a portal with student and admin dashboards, real-time complaint tracking, analytics charts and role-based routing, deployed on Firebase Hosting." },
];
// Hero picture: swap the src for your own file in /public/hero/.
const heroPics = [
  { src: "/hero/train.jpg", alt: "Mayur on a train", x: "14%", y: "10%", w: "72%", r: "-2deg", z: 1, pos: "50% 30%" },
];
const experience = [
  { when: "09/2025 – 03/2026", where: "Remote", role: "ReactJS Development Intern", org: "CometChat",
    points: ["Turned Figma and Adobe XD mockups into pixel-perfect, responsive React and SCSS pages.", "Ensured cross-browser compatibility and took part in team code reviews."] },
  { when: "11/2024 – 01/2025", where: "Navi Mumbai", role: "Full Stack Intern & Team Lead", org: "Bharati Vidyapeeth",
    points: ["Led a team building a complaint portal with two role-based dashboards, live on Firebase Hosting.", "Added real-time Firestore updates and Chart.js analytics for admins."] },
];
const education = [
  { when: "2026 – present", where: "Schmalkalden, Germany", role: "Masters in Applied Computer Science", org: "Hochschule Schmalkalden" },
  { when: "2022 – 2025", where: "Navi Mumbai, India", role: "Bachelor of Computer Applications", org: "Bharati Vidyapeeth Deemed University, Department of Management Studies" },
];
const skills: Record<string, string[]> = {
  Frontend: ["JavaScript (ES6+)", "React.js", "React Native", "TypeScript", "Redux", "HTML5 / CSS3", "Tailwind CSS", "Responsive design"],
  "Backend & Database": ["Node.js", "JWT / OAuth", "MySQL", "PostgreSQL", "Firebase", "Supabase"],
  Languages: ["Python", "Java", "C", "C#"],
  "Tools & Platforms": ["Git & GitHub", "Figma", "Framer", "Webflow", "Advanced Excel"],
};

type RowItem = { when: string; where: string; role: string; org: string; points?: string[] };

function Rows({ items }: { items: RowItem[] }) {
  return (
    <div className="rows">
      {items.map((e) => (
        <div className="row" key={e.role}>
          <div className="when">{e.when}<br />{e.where}</div>
          <div><h3>{e.role}</h3><p style={{ margin: 0 }}>{e.org}</p>
            {e.points && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}</div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <div className="hero"><div className="wrap"><div className="split">
        <div className="txt">
          <p className="kick">Hello, nice to meet you</p>
          <h1>I’m<br />Mayur.</h1>
          <p className="sub">Building with care</p>
          <p style={{ maxWidth: "44ch" }}>I build responsive web and mobile products with React and React Native, with a close eye on how they feel to use.</p>
          <p className="quote">“Good software feels obvious. Getting it to feel that way is the work.”</p>
        </div>
        <div className="art scatter">
          {heroPics.map((p) => (
            <figure className="pic" key={p.src} style={{ "--x": p.x, "--y": p.y, "--w": p.w, "--r": p.r, zIndex: p.z } as CSSProperties}>
              <img src={p.src} alt={p.alt} style={{ objectPosition: p.pos }} />
            </figure>
          ))}
        </div>
      </div></div></div>

      <section id="about"><div className="wrap">
        <p className="label">01 | About</p>
        <div className="split"><h2>Designing and building with intention</h2>
          <div>
            <p>I’m Mayur, a developer from India now studying for an M.Sc. in Applied Computer Science at Hochschule Schmalkalden in Germany.</p>
            <p>I like the space between design and engineering: turning Figma files into pixel-perfect interfaces, and shipping full-stack apps that real people use every day.</p>
            <p>Alongside building, I run UX audits of everyday products and write up what I find, which is why this site has both projects and case studies.</p>
          </div></div>
      </div></section>

      <section id="projects" className="dark"><div className="wrap">
        <p className="label">02 | Projects</p><h2>Built and shipped</h2>
        <ProjectList projects={projects} />
      </div></section>

      <section id="cases"><div className="wrap">
        <p className="label">03 | Case studies</p><h2>How I think</h2>
        <div className="case">
          <div><p className="big">ERFURT<br />MOBIL</p></div>
          <div><p className="kick">UX audit · iOS vs Android</p>
            <p>A comparison of ten screens across two devices of a public transport app: heuristic evaluation, root causes and a redesign proposal.</p>
            <a className="link" href="/case-studies/erfurt-mobil">Read case study →</a></div>
        </div>
      
        <div className="case">
          <div><p className="big">BOTTOM<br />BARS</p></div>
          <div><p className="kick">UX audit · iOS vs Android navigation</p>
            <p>How four popular apps draw their bottom navigation bar on each platform, how Liquid Glass and Material 3 are really being adopted, and why iOS is inconsistent with itself.</p>
            <a className="link" href="/case-studies/bottom-navigation-bars">Read case study →</a></div>
        </div>
      </div></section>

      <section id="experience"><div className="wrap">
        <p className="label">04 | Experience</p><h2>Where I’ve worked</h2><Rows items={experience} />
      </div></section>

      <section id="education"><div className="wrap">
        <p className="label">05 | Education</p><h2>Where I’ve studied</h2><Rows items={education} />
      </div></section>

      <section id="skills"><div className="wrap">
        <p className="label">06 | Toolbox</p><h2>Skills</h2>
        <div className="skills">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group}><h3>{group}</h3><ul>{list.map((s) => <li key={s}>{s}</li>)}</ul></div>
          ))}
        </div>
      </div></section>

      <section id="contact" style={{ borderBottom: 0 }}><div className="wrap">
        <p className="label" style={{ marginBottom: 24 }}>07 | Get in touch</p>
        <div className="split"><h2>Let’s make something thoughtful</h2>
          <form action="mailto:Joshimayur1110@gmail.com" method="post" encType="text/plain">
            <label htmlFor="n">Name</label><input id="n" name="name" required autoComplete="name" />
            <label htmlFor="e">Email</label><input id="e" name="email" type="email" required autoComplete="email" />
            <label htmlFor="m">Message</label><textarea id="m" name="message" required />
            <button type="submit">Send message →</button>
          </form></div>
      </div></section>
    </main>
  );
}
