// Data model + seed content for <Trajectory />, rendered at components/Trajectory.tsx.
//
// EXTENSION PROTOCOL - read this before touching this file
// Adding a new role/milestone is a single append to `nodes`, inserted
// immediately BEFORE the node with `kind: 'future'`. Nothing else in this
// project should need to change: no coordinate, no layout constant, no CSS,
// no edit to Trajectory.tsx itself. The component derives trunk spacing,
// branch parity (even index = fan below, odd index = fan above), and SVG
// path geometry entirely from `nodes.length` and each node's index. If you
// ever find yourself editing a pixel value to make a new node "fit," the
// layout math has regressed - fix the formula, don't hand-tune the result.
//
// Exactly one node must carry `kind: 'future'`, and it must stay last. The
// component asserts this in dev and warns loudly if it's ever zero or more
// than one.

export type NodeKind = "origin" | "milestone" | "role" | "future";
export type NodeStatus = "complete" | "active" | "open";

export interface SkillLeaf {
  id: string;
  label: string;
}

export interface CareerNode {
  id: string;
  kind: NodeKind;
  status: NodeStatus;
  label: string;
  org?: string;
  detail?: string; // role title or qualifier
  start: string; // 'YYYY' or 'YYYY-MM' - ignored for kind: 'future'
  end?: string | null; // null = ongoing; omit = point event
  summary?: string;
  branches?: SkillLeaf[];
  href?: string;
}

export interface CareerGraph {
  nodes: CareerNode[]; // array order IS trunk order
}

function leaves(labels: string[], prefix: string): SkillLeaf[] {
  return labels.map((label, i) => ({ id: `${prefix}-${i}`, label }));
}

export const careerGraph: CareerGraph = {
  nodes: [
    {
      id: "mait",
      kind: "origin",
      status: "complete",
      label: "Joined MAIT",
      org: "Maharaja Agrasen Institute of Technology, Delhi",
      detail: "B.Tech Electronics Engineering",
      start: "2025-08",
      summary:
        "Started B.Tech in Electronics Engineering - the hardware and signals background everything after this is built on.",
    },
    {
      id: "aerostars",
      kind: "milestone",
      status: "active",
      label: "Aerostars",
      org: "Technical Society, MAIT",
      detail: "Member → Core Technical & Creative Team (Mar 2026)",
      start: "2025-09",
      end: null,
      summary:
        "Joined as a member in September 2025; moved into the core technical and creative team in March 2026. Ongoing.",
      branches: leaves(
        ["AI/ML scope", "ML training", "IoT development", "Embedded systems", "Embedded engineering", "Hardware assembly"],
        "aerostars"
      ),
    },
    {
      id: "abconnectz-intern",
      kind: "role",
      status: "complete",
      label: "AB Connectz - Intern",
      detail: "Full-Stack Engineering Intern",
      start: "2026-06",
      end: "2026-07",
      summary: "Full-stack engineering internship across the Node/NestJS backend and the React Native app.",
      branches: leaves(
        ["Node.js", "NestJS", "REST APIs", "React Native", "Version control", "Redis", "PostgreSQL", "Prisma"],
        "abc-intern"
      ),
    },
    {
      id: "abconnectz-fulltime",
      kind: "role",
      status: "active",
      label: "AB Connectz - Full-Time",
      detail: "Full-Stack Engineer, Remote",
      start: "2026-07",
      end: null,
      summary: "Converted to full-time, remote. Current focus: LLM-integrated features and mobile release infrastructure.",
      branches: leaves(
        ["Gemini API integration", "Structured output prompting", "Supabase RLS", "Expo / EAS Build", "Three.js"],
        "abc-ft"
      ),
    },
    {
      id: "broccoli",
      kind: "milestone",
      status: "active",
      label: "Broccoli - Play Store",
      org: "Vnear Labs",
      detail: "Calorie & Body-Comp Platform (Published)",
      start: "2026-08",
      end: null,
      summary:
        "End-to-end architecture, development, and Google Play release of Broccoli under Vnear Labs. Features offline-first SQLite FTS5 sync with Drizzle ORM, NestJS + PostgreSQL backend, Gemini AI food estimation, Skia charts, and an adaptive Bayesian TDEE engine.",
      branches: leaves(
        [
          "Vnear Labs Product",
          "React Native (Expo SDK 57)",
          "Offline-First SQLite + Drizzle",
          "NestJS + PostgreSQL + Redis",
          "Gemini AI Food Vision",
          "Shopify React Native Skia",
          "Adaptive TDEE Bayesian Engine",
          "Play Store Release & EAS CI/CD",
        ],
        "broccoli"
      ),
      href: "/projects/broccoli",
    },
    {
      id: "zucchini-linux",
      kind: "milestone",
      status: "complete",
      label: "Zucchini Linux",
      org: "Samsung Hardware Platform",
      detail: "SM-T295 Dual-Boot & Shared Linux 7.2.8 Kernel",
      start: "2026-10",
      end: null,
      summary:
        "Arch Linux ARM (XFCE) and LineageOS 23.2 (Android 16) booted from one lk2nd menu on one shared Linux 7.2.8 kernel on a locked Samsung Galaxy Tab A 8.0 LTE (SM-T295, Snapdragon 429), built on Y. Shahrabani's SM-T290 work while leaving Samsung's bootloader, partition table, and stock recovery untouched.",
      branches: leaves(
        [
          "Samsung Bootloader Untouched",
          "Shared Linux 7.2.8 Kernel",
          "lk2nd Dual-Boot Menu",
          "Snapdragon 429 (SM-T295) Port",
          "extlinux + Dual-Image Boot",
          "Mesa Freedreno (FD505) on Arch",
          "Arch XFCE + LineageOS 23.2",
          "Single-Unit Measurements & Negative Result",
        ],
        "zucchini"
      ),
      href: "/projects/zucchini-linux",
    },
    {
      id: "kestrel",
      kind: "milestone",
      status: "active",
      label: "Kestrel GCS",
      org: "Flight Software & Robotics",
      detail: "Rust & Tauri v2 UAV Ground Station",
      start: "2026-10",
      end: null,
      summary:
        "Engineered Kestrel, a high-reliability, cross-platform UAV Ground Control Station in Rust, Tokio, and Tauri v2. Architected a 4-tier process topology decoupling 50 Hz MAVLink v2 telemetry from UI rendering, with <220 MB RAM usage, sub-20 ms state latency, WebRTC video streaming (<300 ms), and offline vector map rendering.",
      branches: leaves(
        [
          "Rust & Tokio Systems Core",
          "MAVLink v2 Protocol Engine",
          "ArcSwap Lock-Free State Cache",
          "50 Hz Binary Ring Buffer IPC",
          "Tauri v2 Native Webview Shell",
          "MediaMTX WebRTC Video Stream",
          "PMTiles Offline Vector Map",
          "PX4 & ArduPilot Dialect Normalization",
        ],
        "kestrel"
      ),
      href: "/projects/kestrel",
    },
    {
      id: "vnear-labs",
      kind: "role",
      status: "active",
      label: "Vnear Labs - Founder",
      org: "New Delhi, India",
      detail: "Founder (Commenced Nov 29, 2026)",
      start: "2026-11",
      end: null,
      summary:
        "Commenced Vnear Labs on Nov 29, 2026 as an independent product and systems venture shipping Broccoli on Google Play and advancing applied software & AI tools.",
      branches: leaves(
        [
          "Commenced Nov 29, 2026",
          "Broccoli on Google Play",
          "Product & Systems R&D",
          "Early Growth & Outreach Ops",
          "Full-Stack Infrastructure",
        ],
        "vnear"
      ),
      href: "/projects/broccoli",
    },
    {
      id: "habanero",
      kind: "milestone",
      status: "active",
      label: "Habanero (Under Dev)",
      org: "Local Apple Silicon AI Harness",
      detail: "Newest Active Project · Under Development",
      start: "2026-12",
      end: null,
      summary:
        "Newest project, still under active development: local multimodal AI assistant and verified engineering harness on 16 GB Apple Silicon with dual-speed compute routing, deterministic compiler and Playwright WCAG gates, bitemporal SQLite FTS5 memory, FLUX/Whisper local media, Tailscale phone control, and 0 GB VRAM at rest.",
      branches: leaves(
        [
          "Smart Auto-Router (Sys 1 / Sys 2)",
          "Playwright + Clang Verify Gates",
          "Bitemporal SQLite FTS5 Memory",
          "0 GB VRAM Auto-Unload",
          "FLUX.1 + Kontext + Whisper MLX",
          "Tailscale PIN Mobile Remote",
          "On-Device MLX LoRA Pipeline",
          "Cluster McNemar Eval Harness",
        ],
        "habanero"
      ),
      href: "/projects/habanero",
    },
    {
      id: "next",
      kind: "future",
      status: "open",
      label: "NEXT",
      detail: "unwritten",
      start: "",
    },
  ],
};

if (process.env.NODE_ENV !== "production") {
  const futureCount = careerGraph.nodes.filter((n) => n.kind === "future").length;
  if (futureCount !== 1) {
    console.warn(
      `[Trajectory] careerGraph must contain exactly one node with kind: "future" (found ${futureCount}). ` +
        `The terminal "unwritten" node is the point of the component - fix data/trajectory.ts.`
    );
  }
}
