import { jobs, recent, contributions } from "@/lib/career";
import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { PrintButton } from "@/components/PrintButton";
import { ArrowIcon } from "@/components/ArrowIcon";
export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Experience, selected projects, education and technical skills of software engineer Hüseyin Tunay Çelik.",
};
export default function Resume() {
  return (
    <main id="main" className="container resume-page">
      <div className="resume-actions">
        <Link className="text-link" href="/">
          Portfolio
        </Link>
        <div className="resume-action-tools">
          <a className="button dark" href="/cv/huseyin-tunay-celik-cv.pdf" download>
            Download CV PDF <ArrowIcon direction="down" />
          </a>
          <PrintButton />
        </div>
      </div>
      <header>
        <p className="eyebrow">Professional profile</p>
        <h1>Hüseyin Tunay Çelik</h1>
        <p className="resume-title">Cloud Security & DevSecOps Engineer</p>
        <p>
          Wrocław, Poland · <a href="mailto:h.tunay.celik@gmail.com">h.tunay.celik@gmail.com</a>
        </p>
        <p>
          <a href="https://github.com/Tunaycel">github.com/Tunaycel</a> ·{" "}
          <a href="https://www.linkedin.com/in/huseyin-tunay-celik/">
            linkedin.com/in/huseyin-tunay-celik
          </a>
        </p>
      </header>
      <section>
        <h2>Experience</h2>
        {jobs.map(([name, title, date, text]) => (
          <div key={name}>
            <h3>
              {name} · {title}
            </h3>
            <p>{date}</p>
            <p>{text}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Open source</h2>
        {contributions.map(([name, count, text, url]) => (
          <div key={name}>
            <h3>
              <a href={url}>
                {name} · {count}
              </a>
            </h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Selected projects</h2>
        {recent.slice(0, 3).map(([name, stack, text]) => (
          <div key={name}>
            <h3>
              {name} · {stack}
            </h3>
            <p>{text}</p>
          </div>
        ))}
        {projects
          .filter((p) => p.slug !== "local-llm-pipeline")
          .map((p) => (
            <article key={p.slug}>
              <h3>
                {p.name} <span>— {p.role}</span>
              </h3>
              <p>{p.summary}</p>
              <p className="resume-date">
                {p.status} · {p.stack.join(" / ")}
              </p>
            </article>
          ))}
      </section>
      <section>
        <h2>Technical skills</h2>
        <p>
          <strong>Frontend:</strong> React, Next.js, TypeScript, Tailwind CSS, Playwright
          <br />
          <strong>Backend & data:</strong> Python, FastAPI, Fastify, Flask, Prisma, SQLAlchemy,
          PostgreSQL
          <br />
          <strong>Applied machine learning & cloud:</strong> Ollama, Qwen, Gemini, RAG, AWS, Azure,
          Docker, GitHub Actions
        </p>
      </section>
      <section>
        <h2>Education & credentials</h2>
        <p>
          <strong>B.Eng. Computer Science</strong> — WSB Merito University, Wrocław. Software
          Development specialisation; expected February 2027.
        </p>
        <p>
          Thesis in progress: automated incident response on Azure. Built a Terraform-managed lab
          with Sentinel detection and Logic Apps containment. Five controlled trials recorded a
          13.0-second median response stage and 501.2-second median total containment time;
          evaluation ongoing.
        </p>
        <p>
          <strong>Oracle Cloud Infrastructure 2025 Foundations Associate</strong> — passed 7 January
          2026, score 93%.
        </p>
        <p>Turkish: native · English: professional working proficiency · Polish: learning</p>
      </section>
    </main>
  );
}
