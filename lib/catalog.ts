import { recent } from "./career";
import { projects, type Project } from "./projects";

const chapters: Record<string, [string, string, string, string, string, string]> = {
  kubestale: [
    "Security",
    "Tool author",
    "A deployment can look healthy after a configuration change while a process still holds a previous revision. I wanted to know which workloads actually picked up the change.",
    "Inspect the running workload",
    "I paired a Go inventory with kernel-level evidence from eBPF. The distinction matters when a volume changes on disk while an application keeps an older file open.",
    "I released v0.2.2 for Linux on amd64 and arm64. I checked the workflow in kind and tested cgroup v1 integration on Ubuntu 22.04.",
  ],
  nullfilter: [
    "Security",
    "Research & implementation",
    "How much confidence should a sign-in system place in browser telemetry? My research examines where a signal can help an analyst and where it stops being reliable.",
    "Separate observation from identity",
    "I treated browser observations as inputs to a monitoring workflow. WebAuthn handles the part that depends on a credential being bound to the correct origin.",
    "I documented the limits of the observations and added CEF output for security monitoring systems.",
  ],
  "Voxgig Resend SDK": [
    "Tools",
    "Freelance SDK developer at Voxgig",
    "I wanted to see how much of a usable TypeScript client could come from a Resend API definition and where the tooling would need changes.",
    "Test the consumer experience",
    "I exercised the client on two operating systems and checked a live request. I kept notes on the steps that would slow down another developer using the same tooling.",
    "The suite passed 522 tests on Ubuntu and Windows. Voxgig opened six issues across sdkgen and apidef based on my report.",
  ],
  Waymark: [
    "Tools",
    "Personal project",
    "After switching between several projects, the most recent change rarely tells me why I stopped. I wanted a quick way to pick up the thread.",
    "Start with the project map",
    "Waymark brings project history and a review of recent work into the same flow. The map helps me find the project before I revisit the details.",
    "The output is a short handoff for my next session, with the work I last touched and where to resume.",
  ],
  "ai-producer-platform": [
    "Tools",
    "Audio application development",
    "A vocal idea can arrive before the arrangement. I wanted to start a session with the recording and find its musical context before processing the sound.",
    "Keep analysis separate from mastering",
    "The React interface sends audio to a FastAPI service. Librosa estimates tempo and key, while a separate Pedalboard chain handles the sound processing.",
    "The studio connects the initial recording, musical analysis and mastering in a single workflow.",
  ],
  "Computer Guardian": [
    "Desktop",
    "Desktop application development",
    "Deleting a duplicate is an easy decision to get wrong. Two identical files can serve different purposes depending on their location.",
    "Make changes reversible",
    "I kept the scan within a user-selected scope. The React interface presents candidates, and the Rust application waits for confirmation before moving files into quarantine.",
    "A recovery journal supports restoration. I covered both the interface and Rust logic with tests and checked the end-to-end flow in Playwright.",
  ],
  SnowRoad: [
    "Mobile",
    "Application & experience · Two-person team",
    "SnowRoad starts with a planning question shared by skiers and snowboarders. Which resort should I explore for my next trip?",
    "Design for the phone",
    "I own the mobile application and its interaction design. I use React Native and TypeScript with Expo to develop the resort discovery experience.",
    "The project is in development. My current scope is the mobile experience for discovering ski and snowboard resorts.",
  ],
};
const entries = [
  ...recent,
  [
    "Computer Guardian",
    "Rust · Tauri · TypeScript · React",
    "A Windows utility for reviewing duplicate files and restoring quarantined items.",
    ["Folder scan", "Duplicate review", "Confirm move", "Quarantine or restore"],
  ],
  [
    "SnowRoad",
    "Expo · React Native · TypeScript",
    "A mobile guide to ski and snowboard resorts.",
    ["Resort discovery", "Mobile interface", "Expo / React Native"],
  ],
] as const;
const additions: Project[] = entries.map(([name, tools, summary, steps]) => {
  const [category, role, problem, title, body, outcome] = chapters[name];
  const slug =
    name === "Voxgig Resend SDK" ? "resend-voxgig-sdk" : name.toLowerCase().replaceAll(" ", "-");
  return {
    slug,
    name,
    category,
    summary,
    subtitle: summary,
    role,
    status: name === "SnowRoad" ? "In development" : "Public repository",
    stack: tools.split(" · "),
    problem,
    decisions: [{ title, body }],
    diagram: [...steps],
    outcome,
    source: name === "SnowRoad" ? undefined : "https://github.com/Tunaycel/" + slug,
    sourceLabel: "View on GitHub",
  };
});
export const catalog = [...additions, ...projects];
