"use client";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import "./repositories.css";

export type Summary = Pick<Project, "name" | "summary" | "stack">;

export function RepositoryBrowser({
  projects,
  back,
  close,
}: {
  projects: Summary[];
  back: () => void;
  close: () => void;
}) {
  const [query, search] = useState("");
  const term = query.trim().toLowerCase();
  const matches = projects.filter((p) =>
    [p.name, p.summary, ...p.stack].some((value) => value.toLowerCase().includes(term)),
  );
  return (
    <>
      <div className="repo-bar">
        <button autoFocus onClick={back}>
          Terminal
        </button>
        <span>Portfolio / Tunaycel</span>
        <button onClick={close}>Close</button>
      </div>
      <div className="repo-body">
        <div className="repo-owner">
          <img src="/images/huseyin-tunay-celik.jpeg" alt="" width="58" height="58" />
          <div>
            Hüseyin Tunay Çelik<small>@Tunaycel</small>
          </div>
        </div>
        <h2>Projects ({matches.length})</h2>
        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects or technologies"
          value={query}
          onChange={(event) => search(event.target.value)}
        />
        {matches.map((p) => (
          <article className="repo-row" key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <small>{p.stack.join(" · ")}</small>
          </article>
        ))}
        {!matches.length && <p role="status">No matching projects.</p>}
      </div>
    </>
  );
}
