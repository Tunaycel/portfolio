"use client";
import { Study } from "./Study";

import { useState } from "react";
import { ArrowIcon } from "./ArrowIcon";
import type { Project } from "@/lib/projects";
type Entry = Pick<Project, "name" | "role" | "summary" | "diagram"> & {
  href?: string;
  category: string;
};
export function Work({ projects }: { projects: Entry[] }) {
  const [category, set] = useState("All");
  const entries = projects;
  const [name, choose] = useState("");
  const filtered = entries.filter((e) => category === "All" || category === e.category);
  const selected = filtered.find((e) => e.name === name) ?? filtered[0];
  return (
    <section className="folio" id="work">
      <h2>Projects</h2>
      <div className="categories">
        {["All", ...new Set(entries.map((e) => e.category))].map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => {
              set(c);
              choose("");
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="catalog">
        <select
          className="project-select"
          aria-label="Project"
          value={selected.name}
          onChange={(event) => choose(event.target.value)}
        >
          {filtered.map((e) => (
            <option key={e.name}>{e.name}</option>
          ))}
        </select>
        <div className="index" key={category}>
          {filtered.map((e) => (
            <button key={e.name} aria-pressed={e === selected} onClick={() => choose(e.name)}>
              {e.name}
            </button>
          ))}
        </div>
        <span role="status" className="announce">
          {selected.name}
        </span>
        <div key={selected.name} className="sheet">
          <div>
            <small>{selected.role}</small>
            <h3>{selected.name}</h3>
            <p>{selected.summary}</p>
            {selected.href && (
              <a href={selected.href}>
                Read case study
                <ArrowIcon />
              </a>
            )}
          </div>
          <Study name={selected.name} diagram={selected.diagram} />
        </div>
      </div>
    </section>
  );
}
