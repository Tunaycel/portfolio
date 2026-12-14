"use client";
import { useState } from "react";
import { researchMetrics, trials } from "@/lib/research";
import { ArrowIcon } from "./ArrowIcon";
export function ResearchFeature() {
  const [selected, select] = useState(0);
  const t = trials[selected];
  const peak = Math.max(...trials.map((v) => v.total));
  return (
    <section className="folio" id="research">
      <div>
        <h2>Where did the time go?</h2>
        <p>
          For my thesis, I measured automated incident response on one Azure host. Across five
          trials, the median time to containment was {researchMetrics.total.toFixed(1)} seconds.
          Detection took the longest in every run.
        </p>
        <a href="/research/azure-incident-response">
          Read the experiment <ArrowIcon />
        </a>
      </div>
      <div className="chart">
        <h3>Time to containment</h3>
        {trials.map((row, i) => (
          <button key={row.id} aria-pressed={i === selected} onClick={() => select(i)}>
            Run {row.id}
            <span>
              {[row.ingestion, row.detection, row.response].map((n, j) => (
                <i key={j} style={{ width: (n / peak) * 100 + "%" }} />
              ))}
            </span>
            {row.total.toFixed(1)} s
          </button>
        ))}
        <div aria-live="polite">
          {["Ingestion", "Detection", "Response"].map((stage, i) => (
            <span key={stage}>
              {stage}
              <b>{[t.ingestion, t.detection, t.response][i]} s</b>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
