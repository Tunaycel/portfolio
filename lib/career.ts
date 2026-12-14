export const jobs = [
  [
    "Birthday Messaging",
    "Cybersecurity & Cloud Computing Intern",
    "Oct 2026 – present · London",
    "I compared remote access options for the team and proposed a phased Zero Trust rollout covering identity, access and offboarding.",
    "https://www.birthdaymessaging.com/",
    "birthday.png",
  ],
  [
    "BlueSense",
    "Back End Developer Intern",
    "Sep 2026 – present · Boston",
    "I worked on checkout, authentication and uploads. My 23 merged changes include regression tests for backend integrations.",
    "",
    "",
  ],
  [
    "Voxgig",
    "Open Source SDK Developer · Freelance",
    "Sep – Oct 2026 · Dublin",
    "I built a TypeScript SDK for Resend and ran 522 tests on Windows and Ubuntu. My developer experience report led to six upstream issues.",
    "https://www.voxgig.com/",
    "voxgig.png",
  ],
  [
    "Nest2Move",
    "Software Development Intern",
    "Mar – Sep 2026 · Kraków",
    "I built procurement approvals for Pro2Move and connected two marketplaces to PazarPilot’s inventory and shipping workflows.",
    "https://nest2move.com/",
    "nest2move.png",
  ],
];
export const contributions = [
  [
    "Chromium BiDi",
    "GoogleChromeLabs",
    "I handled rejected network operations when a browser tab closes before the operation finishes.",
    "https://github.com/GoogleChromeLabs/chromium-bidi/commit/fc508136cf905ad17bc906d96826b287f6db230f",
  ],
  [
    "Nordstjernen Sol",
    "28 merged pull requests",
    "I worked on memory safety and browser policies in a web browser written in C.",
    "https://github.com/nordstjernen-web/nordstjernen-sol-browser/pulls?q=is%3Apr+is%3Amerged+author%3ATunaycel",
  ],
  [
    "helmbulance",
    "11 merged pull requests",
    "I improved redaction in logs and reports and added limits to chart reads in this Go tool for testing Helm charts.",
    "https://github.com/Git-Hospital/helmbulance/pulls?q=is%3Apr+is%3Amerged+author%3ATunaycel",
  ],
];
export const recent = [
  [
    "kubestale",
    "Go · eBPF · Kubernetes",
    "I built a tool to flag workloads that still use a previous Secret or ConfigMap after rotation.",
    ["Configuration changes", "Workload inspection", "Stale mount report"],
  ],
  [
    "nullfilter",
    "TypeScript · WebAuthn",
    "My research compares phishing telemetry with the guarantees of origin-bound authentication.",
    ["Browser signals", "WebAuthn verification", "SIEM event"],
  ],
  [
    "Voxgig Resend SDK",
    "TypeScript · sdkgen · apidef",
    "I built a TypeScript client for the Resend API with Voxgig’s tools and ran 522 tests across Windows and Ubuntu.",
    ["API definition", "SDK build", "Cross-platform tests"],
  ],
  [
    "Waymark",
    "Developer tools",
    "A personal project map that helps me pick up unfinished work.",
    ["Project history", "Work review", "Next steps"],
  ],
  [
    "ai-producer-platform",
    "Python · React",
    "A vocal-first studio with tempo and key analysis and a mastering chain.",
    ["Vocal input", "librosa analysis", "Pedalboard mastering"],
  ],
] as const;
