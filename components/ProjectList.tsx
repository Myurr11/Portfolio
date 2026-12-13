"use client";
import { useState } from "react";

type Project = { tag: string; name: string; href: string; stack: string; desc: string };

export default function ProjectList({ projects, initial = 2 }: { projects: Project[]; initial?: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.slice(0, initial);
  return (
    <>
      <div id="project-list" style={{ marginTop: 56 }}>
        {shown.map((p) => (
          <div className="item" key={p.name}>
            <div><p className="tags">{p.tag}</p><h3>{p.name}</h3></div>
            <div><p>{p.desc}</p><p className="tags">{p.stack}</p><a className="link" href={p.href}>View repository →</a></div>
          </div>
        ))}
      </div>
      {projects.length > initial && (
        <button type="button" className="more-btn" aria-expanded={all} aria-controls="project-list" onClick={() => setAll(!all)}>
          {all ? "Show less ↑" : `View all projects (${projects.length}) ↓`}
        </button>
      )}
    </>
  );
}
