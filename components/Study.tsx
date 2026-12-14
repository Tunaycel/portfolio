"use client";
import { ProjectVisual } from "./ProjectVisual";
import { useState } from "react";
const notes: Record<string, string[]> = {
  kubestale: [
    "A Kubernetes Secret changes. The cluster now has a new revision, but an application can still hold the old one.",
    "The Go tool checks what the workload has mounted. Kernel evidence helps distinguish an old file still in use from a fresh revision.",
    "The report points to the workloads that still need attention. I tested the checks on x86 and Arm Linux systems.",
  ],
  nullfilter: [
    "The browser supplies signals that may suggest a phishing proxy. I treated those signals as evidence with limits.",
    "WebAuthn ties authentication to the site origin. This is the part of the design I rely on for identity.",
    "The research tool formats alerts for monitoring systems so the observations can be reviewed separately.",
  ],
  "Voxgig Resend SDK": [
    "I started with the Resend API definition and mapped the operations a TypeScript client needs.",
    "I used Voxgig’s tooling to build the client and documented friction in the developer workflow.",
    "I ran 522 tests on Linux and Windows and checked a live request. My report led to six upstream issues.",
  ],
  Waymark: [
    "A project left untouched for weeks can be hard to resume. Waymark starts from its history.",
    "The review connects recent work across projects.",
    "The result is a short reminder of where I stopped and what to pick up next.",
  ],
  "ai-producer-platform": [
    "The starting material is a vocal recording in a React studio.",
    "The Python service uses librosa to estimate key and tempo.",
    "A Pedalboard processing chain handles mastering behind the studio interface.",
  ],
  "Computer Guardian": [
    "The user chooses a folder to limit the scope of the scan.",
    "Potential duplicates are presented for review before any files move.",
    "Moving files requires explicit confirmation.",
    "A recovery journal keeps the information needed to restore quarantined files.",
  ],
  SnowRoad: [
    "SnowRoad helps skiers and snowboarders discover resorts.",
    "In our two-person team I own the application experience.",
    "I build the mobile interface with Expo, React Native and TypeScript.",
  ],
  "Local intelligence": [
    "I collected public pages from around 110 companies for Pro2Move.",
    "Collection runs separately from inference so I can check the input before extraction.",
    "Prompt templates guide a local Qwen model through industry and market positioning fields.",
    "The resulting metadata joins the existing company records in PostgreSQL.",
  ],
  PazarPilot: [
    "Two marketplaces provide listings and order data in different formats.",
    "A shared interface keeps platform-specific API behavior inside each adapter.",
    "Inventory movements are tracked against warehouse locations.",
    "The operations panel connects order review to shipping labels and tracking.",
  ],
  PlusEmlak: [
    "A property listing supplies the source photograph.",
    "Agents can correct the proposed zones before composing the visual.",
    "The editor combines the listing and the chosen brand template.",
    "The finished visual is prepared for social channels.",
  ],
  CVForge: [
    "The user supplies their experience and target role.",
    "A Flask application prepares the document in memory.",
    "The cloud exercise uses S3 for files and DynamoDB for records.",
    "A time-limited link lets the user retrieve the PDF.",
  ],
  "data-stock": [
    "The inventory system starts from the original item price.",
    "Only campaigns active at the time of the scan qualify.",
    "Explicit priorities settle overlapping offers.",
    "The price history preserves the reason for the final amount.",
  ],
};
export function Study({ name, diagram }: { name: string; diagram: string[] }) {
  const [paused, pause] = useState(false);
  const [step, set] = useState(0);
  return (
    <div className="study">
      <ProjectVisual name={name} step={step} />
      <button className={paused ? "motion paused" : "motion"} onClick={() => pause(!paused)}>
        {paused ? "Play animation" : "Pause animation"}
      </button>
      <div className="stages">
        {diagram.map((s, i) => (
          <button key={s} onClick={() => set(i)} aria-pressed={i === step}>
            {s}
          </button>
        ))}
      </div>
      <p aria-live="polite">{notes[name]?.[step] ?? diagram[step]}</p>
    </div>
  );
}
