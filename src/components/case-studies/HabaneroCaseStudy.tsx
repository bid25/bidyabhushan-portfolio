"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface StageInfo {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  code: string;
  invariant: string;
  failureGuard: string;
}

const habaneroStages: StageInfo[] = [
  {
    id: "stage-1",
    title: "Smart Auto-Router & Dual-Speed Compute",
    subtitle: "Adaptive System 1 / System 2 Classification",
    role: "Classifies prompts, attached files, and mic audio across multi-turn chat, macOS actions, vision OCR, media generation, or verified engineering pipelines, dynamically allocating fast direct answers vs hidden-scratchpad reasoning.",
    code: `// core/engine.ts & core/router.ts
const plan = classifyComputeMode(promptText, { hasFileContext, boost });
// System 1 (fast direct actions): think = false (~1s latency)
// System 2 (debugging, architecture, multi-step): think = true
// Behavior flags: enforceToolCalls, bypassWebForDesktopActions`,
    invariant: "Fast everyday actions avoid thinking-token latency; complex debugging escalates into System 2 reasoning automatically.",
    failureGuard: "Optional hybrid web/cloud fallback fails gracefully to 100% local offline execution whenever disabled or offline."
  },
  {
    id: "stage-2",
    title: "Verify & Bounded Repair Pipeline",
    subtitle: "Objective Compiler, DB & Headless Browser Checks",
    role: "Runs plan -> N candidates -> verify -> critique -> repair -> select. Never trusts single-shot local output: runs clang -std=c11, Python ast.parse, in-memory sqlite3 FTS5, SVG viewBox/DOM bounds, and Playwright mobile + WCAG contrast math.",
    code: `$ habanero run "build responsive telemetry view" --n 2 --rounds 3
[VERIFY:clang]     clang -std=c11 -Wall -Wextra -Werror + ASan/UBSan
[VERIFY:browser]   375x812 & 1440x900: 0 horizontal overflow, 0 console errors
[VERIFY:contrast]  per-element WCAG luminance >= 4.5:1 body / >= 3.0:1 large
[SELECT]           score = verify.score * 0.6 + (rubric / 10) * 0.4`,
    invariant: "Every artifact is scored objectively by real toolchains; diagnostic stderr and layout bounding boxes feed bounded repairs.",
    failureGuard: "Critique-and-polish passes are re-verified end to end to reject any regression before promoting an output."
  },
  {
    id: "stage-3",
    title: "Bitemporal Memory & Local MLX Media",
    subtitle: "Provenance-Guarded SQLite FTS5 + 0 GB VRAM Unload",
    role: "Pairs a bitemporal SQLite FTS5 personal memory and document vault with native Apple Silicon MLX media pipelines (Qwen3-VL vision, FLUX.1-schnell, FLUX.1-Kontext editing, mlx-whisper STT, DIS optical-flow & __frame(t) video) under strict unload discipline.",
    code: `// core/memory.ts + core/media.ts + media/image.py
// Memories track valid_from / invalid_at, provenance, and taint flags
// Pre-media VRAM lock: lms unload --all before loading FLUX 4-bit
// Post-run & idle hook: back to 0 GB VRAM at rest on 16 GB RAM`,
    invariant: "Privacy blocklist beats allowlist (credentials & excluded repos blocked before tool reads); idle unified memory stays at 0 GB.",
    failureGuard: "Sequential exclusive lock prevents LLM + diffusion co-residency from thrashing swap on 16 GB unified memory."
  },
  {
    id: "stage-4",
    title: "Web Studio, Tailscale Remote & Eval Harness",
    subtitle: "PIN-Authenticated Mobile Control + Statistical Model Gates",
    role: "Serves a CSRF-guarded local Studio on 127.0.0.1 paired with Tailscale Serve HTTPS + 6-digit PIN mobile remote control. Evaluates adapters and router flags with cluster-aware McNemar tests, bootstrap intervals, and raw noise-floor gates.",
    code: `// core/remote.ts & core/eval.ts
// Mobile auth: 6-digit PIN -> HMAC-SHA256 HttpOnly cookie + rate limit
// Eval modes: raw (temperature 0) vs full production router pipeline
// Promotion gate: must beat measured raw noise floor across blind probes`,
    invariant: "Foreign browser origins are rejected on state-changing localhost endpoints; model weight changes never promote on loss alone.",
    failureGuard: "Staged versioned model directories + thermal/AC pmset preflight protect the live runtime from failed swaps."
  }
];

const habaneroChecklist = [
  "Smart Auto-Router (System 1 / System 2)",
  "N-candidate plan -> verify -> repair -> select",
  "clang -Werror + ASan/UBSan + Python AST checks",
  "Playwright 375x812 overflow + WCAG contrast gate",
  "0 GB VRAM at rest (auto-unload & idle timeout)",
  "Bitemporal SQLite FTS5 memory & knowledge vault",
  "FLUX.1-schnell & Kontext 4-bit local image suite",
  "mlx-whisper STT + optical-flow & __frame(t) video",
  "Provenance, taint & 3-tier privacy redaction",
  "Tailscale private HTTPS + 6-digit PIN remote",
  "Host/Origin/CSRF-hardened local Web Studio",
  "Cluster McNemar & noise-floor eval harness"
];

const habaneroProblems = [
  {
    tag: "A",
    title: "16 gb unified memory swap stalls",
    summary:
      "Loading a 9B multimodal model, a coding model, and FLUX diffusion weights together on a 16 GB Apple Silicon machine stalled on swap for over 120 seconds. Fix: enforced an exclusive sequential run lock and automatic lms unload --all before MLX image/video jobs, returning VRAM to 0 GB at rest.",
    codeDiff: `- // Concurrent LLM + diffusion residency on 16 GB unified memory\n- await loadLLM(); await loadFlux(); // > 120s OS swap stall\n+ // Sequential exclusive lock + explicit VRAM eviction\n+ await lmsUnloadAll(); // Free 100% unified RAM before MLX mflux\n+ try { await runFlux4Bit(opts); } finally { await unloadIdle(); }`,
    takeaway: "Strict unload discipline makes multi-model multimodal workflows reliable inside 16 GB."
  },
  {
    tag: "B",
    title: "single-shot local model hallucinations",
    summary:
      "Small open-weight models often pass syntax on paper while failing real compilation or breaking mobile layouts with bad contrast and horizontal overflow. Fix: moved quality out of prompt wishes into core/verify.ts running clang, python3, sqlite3, and headless Playwright + WCAG luminance checks in the repair loop.",
    codeDiff: `- // Single-shot generation without tool verification\n- return await llm.generate(prompt);\n+ // Objective verification + diagnostic repair pass\n+ const report = await verifyArtifact(candidate, { width: 375, height: 812 });\n+ if (!report.pass) candidate = await repairWithDiagnostics(report.errors);`,
    takeaway: "Models write, real compilers and browsers judge: deterministic checks beat larger prompts."
  },
  {
    tag: "C",
    title: "4-bit requantization erasing lora gains",
    summary:
      "Naive loss-based training looked promising, but fusing a LoRA back into 4-bit weights shifted cross-entropy by the requantization noise floor without moving real task accuracy. Fix: built a dual-mode statistical eval harness (raw vs pipeline, cluster McNemar + noise floor) so weight promotion requires beating measured noise on blind probes.",
    codeDiff: `- // Trusting training loss curve & 10-prompt check\n- if (validLoss < prevLoss) promoteAdapter();\n+ // Cluster McNemar + raw-mode noise-floor gate on blind probes\n+ const delta = await evalSuite.compare(candidate, baseline, { mode: "raw" });\n+ if (!delta.beatsNoiseFloor || delta.correctedP > 0.05) abortPromote();`,
    takeaway: "Evaluate the fused quantized runtime on blind clustered probes, never raw training loss."
  },
  {
    tag: "D",
    title: "untrusted tool outputs polluting memory",
    summary:
      "Web fetches, shell output, and local browser pages can leak secrets or inject instructions into persistent memory, while localhost endpoints are exposed to any browser tab. Fix: added bitemporal memory validity, trust-tier taint propagation, privacy path blocklists, and Host/Origin/CSRF checks on Studio.",
    codeDiff: `- // Auto-save all tool results straight into retrieval memory\n- db.insertMemory({ content: toolOutput, source: "auto" });\n+ // Trust-tier taint + explicit secret redaction & Host/Origin guard\n+ const trust = getToolTrustTier(toolName); // untrusted_web | untrusted_local\n+ if (trust !== "trusted") record.tainted = true; // excluded from LoRA & passive RAG`,
    takeaway: "Local memory needs provenance tracking, taint isolation, and explicit CSRF defense from day one."
  }
];

export function HabaneroCaseStudy() {
  const [replayKey, setReplayKey] = useState<number>(1);
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [expandedProblem, setExpandedProblem] = useState<number | null>(null);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);
  const schematicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsIntersecting(true);
        }
      },
      { threshold: 0.15 }
    );
    if (schematicRef.current) {
      observer.observe(schematicRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="w-full">
      <div className="un w-full max-w-[1000px] mx-auto">
        <div
          className="relative bg-[#FFF0B3] border-3 sm:border-4 border-[#0B3D2E] p-4 sm:p-8 md:p-12 shadow-[6px_6px_0_#0B3D2E] sm:shadow-[12px_12px_0_#0B3D2E] overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(#0B3D2E14 1.5px,transparent 1.5px),linear-gradient(90deg,#0B3D2E14 1.5px,transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
        >
          {/* Sheet Header */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "12px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "11px",
              lineHeight: "1.8",
              color: "#0B3D2E",
            }}
          >
            <span>UNDER DEVELOPMENT</span>
            <span>FIG. HABANERO-03</span>
          </div>

          {/* Badges */}
          <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2.5 font-mono text-[11px] sm:text-[13px] font-bold">
            <span className="bg-[#FFD93B] text-[#0B3D2E] border-2 border-[#0B3D2E] px-2 sm:px-2.5 py-0.5 sm:py-1">
              UNDER DEVELOPMENT
            </span>
            <span className="border-2 border-[#0B3D2E] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              Apple Silicon 16 GB
            </span>
            <span className="border-2 border-[#0B3D2E] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              Local MLX + LM Studio
            </span>
            <span className="border-2 border-[#0B3D2E] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              Playwright &amp; Clang Gates
            </span>
            <span className="border-2 border-[#0B3D2E] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              SQLite FTS5 Memory
            </span>
            <span className="hidden sm:inline-block border-2 border-[#0B3D2E] px-2.5 py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              FLUX / Kontext / Whisper
            </span>
            <span className="hidden sm:inline-block border-2 border-[#0B3D2E] px-2.5 py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              Tailscale HTTPS Remote
            </span>
            <span className="border-2 border-[#0B3D2E] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              0 GB VRAM at Rest
            </span>
            <span className="hidden sm:inline-block border-2 border-[#0B3D2E] px-2.5 py-1 bg-[#FFF8D6] text-[#0B3D2E]">
              Statistical Eval Harness
            </span>
          </div>

          {/* Title with circled HABANERO, pink swoosh, and official logo stamp */}
          <div className="my-5 flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="m-0 font-hand font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] text-[#0B3D2E] break-words">
                <span className="inline-block border-3 sm:border-4 border-[#FF5C8A] rounded-full px-3 sm:px-5 -rotate-2">
                  HABANERO
                </span>{" "}
                - Local AI &amp; Verified Harness
              </h1>
              <svg
                viewBox="0 0 460 20"
                fill="none"
                className="w-full max-w-[460px] h-auto block mt-1"
              >
                <path
                  className="dw"
                  pathLength="1"
                  d="M4 12 C120 4, 270 18, 450 10"
                  stroke="#FF5C8A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>

            <div className="flex sm:flex-col items-center gap-2 self-start shrink-0">
              <Image
                src="/images/habanero-logo.svg"
                alt="Habanero official logo"
                width={76}
                height={76}
                unoptimized
                className="w-14 h-14 sm:w-[76px] sm:h-[76px] block object-contain border-3 border-[#0B3D2E] shadow-[3px_3px_0_#0B3D2E]"
              />
              <div className="font-pixel text-[7px] text-center text-[#0B3D2E]">
                APP ICON
              </div>
            </div>
          </div>

          {/* 1. the problem */}
          <h2 className="mt-4 sm:mt-6 mb-2 font-hand text-3xl sm:text-4xl font-bold text-[#0B3D2E]">
            1. the problem
          </h2>
          <p className="m-0 mb-4 sm:mb-5 font-hand text-lg sm:text-[22px] leading-[1.4] sm:leading-[1.45] text-[#0B3D2E]">
            Single-shot local LLMs routinely hallucinate broken builds and inaccessible UIs, while running language, vision, and diffusion models simultaneously on a 16 GB laptop stalls OS swap. <span style={{ background: "#FF5C8A55", padding: "0 4px" }}>Habanero wraps open-weight Apple Silicon models in deterministic compiler/browser verification, bitemporal FTS5 memory, local MLX media, and Tailscale remote access while staying at 0 GB VRAM at rest.</span>
          </p>

          {/* ── 4 BOXES SCHEMATIC CONTAINER WITH INTERACTIVE INSPECTOR ── */}
          <div
            ref={schematicRef}
            className="my-4 sm:my-7 border-3 border-[#0B3D2E] bg-[#FFF8D6] p-3 sm:p-5 shadow-[4px_4px_0_#0B3D2E]"
          >
            {/* Top Toolbar: Interactive Controls */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                marginBottom: "12px",
                paddingBottom: "8px",
                borderBottom: "2px dashed #0B3D2E33",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="flex-wrap">
                <span
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: "9px",
                    background: "#0B3D2E",
                    color: "#FFD93B",
                    padding: "3px 6px",
                  }}
                >
                  INTERACTIVE ARCHITECTURE
                </span>
                <span className="sm:hidden font-pixel text-[8px] bg-[#0B3D2E] text-[#FFD93B] px-1.5 py-0.5">
                  SWIPE ⇄
                </span>
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "#0B3D2E",
                  }}
                  className="hidden sm:inline"
                >
                  Click any box to inspect subsystem
                </span>
              </div>
              <button
                type="button"
                onClick={handleReplay}
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "9px",
                  background: "#FF5C8A",
                  color: "#0B3D2E",
                  border: "2px solid #0B3D2E",
                  padding: "4px 10px",
                  cursor: "pointer",
                  boxShadow: "2px 2px 0 #0B3D2E",
                }}
                className="hover:translate-x-[1px] hover:translate-y-[1px]"
              >
                ↺ REPLAY DRAWING
              </button>
            </div>

            {/* SVG Schematic: Habanero Architecture */}
            <div key={replayKey} className={`w-full overflow-x-auto pb-2 ${!isIntersecting ? "pipeline-paused" : ""}`}>
              <svg
                role="img"
                aria-label="Schematic: Smart Auto-Router to Verify and Repair Pipeline, Bitemporal Memory and MLX Media, and Studio plus Eval Harness"
                viewBox="0 0 940 230"
                className="w-full min-w-[520px] sm:min-w-0"
                style={{ display: "block" }}
              >
                {/* ── Box 1: auto-router (x: 24 to 194) ── */}
                <g
                  onClick={() => setSelectedStage(0)}
                  style={{ cursor: "pointer" }}
                  className="transition-transform hover:scale-[1.01]"
                >
                  {selectedStage === 0 && (
                    <rect
                      x="20"
                      y="20"
                      width="178"
                      height="154"
                      fill="#FF5C8A18"
                      stroke="#FF5C8A"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}
                  <path
                    className="dw"
                    pathLength="1"
                    d="M24 24 L194 24 L194 170 L24 170 Z"
                    fill={selectedStage === 0 ? "#FFF0B3" : "none"}
                    stroke={selectedStage === 0 ? "#FF5C8A" : "#0B3D2E"}
                    strokeWidth={selectedStage === 0 ? "3.5" : "2.5"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <text
                    className="fi"
                    x="36"
                    y="62"
                    fontFamily="Caveat, cursive"
                    fontSize="22"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 0 ? "bold" : "normal"}
                    style={{ animationDelay: "0.8s" }}
                  >
                    auto-router
                  </text>
                  <text
                    className="fi"
                    x="36"
                    y="92"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "1.0s" }}
                  >
                    sys1 fast / sys2 think
                  </text>
                  <text
                    className="fi"
                    x="36"
                    y="124"
                    fontFamily="Caveat, cursive"
                    fontSize="16"
                    fill="#FF5C8A"
                    fontWeight="bold"
                    style={{ animationDelay: "1.2s" }}
                  >
                    mac tools + optional web
                  </text>
                  <text
                    className="fi"
                    x="109"
                    y="198"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="20"
                    fill={selectedStage === 0 ? "#FF5C8A" : "#0B3D2E"}
                    fontWeight="bold"
                    style={{ animationDelay: "1.4s" }}
                  >
                    01: route intent
                  </text>
                </g>

                {/* Arrow 1 */}
                <path
                  className="dw"
                  pathLength="1"
                  d="M204 96 C220 88 238 104 256 96 M256 96 L246 88 M256 96 L246 104"
                  fill="none"
                  stroke="#FF5C8A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animationDelay: "1.8s" }}
                />

                {/* ── Box 2: verify & repair (x: 266 to 476) ── */}
                <g
                  onClick={() => setSelectedStage(1)}
                  style={{ cursor: "pointer" }}
                  className="transition-transform hover:scale-[1.01]"
                >
                  {selectedStage === 1 && (
                    <rect
                      x="262"
                      y="20"
                      width="218"
                      height="154"
                      fill="#FF5C8A18"
                      stroke="#FF5C8A"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}
                  <path
                    className="dw"
                    pathLength="1"
                    d="M266 24 L476 24 L476 170 L266 170 Z"
                    fill={selectedStage === 1 ? "#FFF0B3" : "none"}
                    stroke={selectedStage === 1 ? "#FF5C8A" : "#0B3D2E"}
                    strokeWidth={selectedStage === 1 ? "3.5" : "2.5"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animationDelay: "2.2s" }}
                  />
                  <text
                    className="fi"
                    x="280"
                    y="62"
                    fontFamily="Caveat, cursive"
                    fontSize="22"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 1 ? "bold" : "normal"}
                    style={{ animationDelay: "2.8s" }}
                  >
                    verify &amp; repair
                  </text>
                  <text
                    className="fi"
                    x="280"
                    y="90"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "3.0s" }}
                  >
                    clang / python / sqlite3
                  </text>
                  <text
                    className="fi"
                    x="280"
                    y="118"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "3.2s" }}
                  >
                    playwright 375px + wcag
                  </text>
                  <text
                    className="fi"
                    x="280"
                    y="146"
                    fontFamily="Caveat, cursive"
                    fontSize="16"
                    fill="#FF5C8A"
                    fontWeight="bold"
                    style={{ animationDelay: "3.4s" }}
                  >
                    plan -&gt; N -&gt; repair -&gt; pick
                  </text>
                  <text
                    className="fi"
                    x="371"
                    y="198"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="20"
                    fill={selectedStage === 1 ? "#FF5C8A" : "#0B3D2E"}
                    fontWeight="bold"
                    style={{ animationDelay: "4.0s" }}
                  >
                    02: deterministic gates
                  </text>
                </g>

                {/* Arrow 2 */}
                <path
                  className="dw"
                  pathLength="1"
                  d="M486 96 C506 88 526 104 548 96 M548 96 L538 88 M548 96 L538 104"
                  fill="none"
                  stroke="#FF5C8A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animationDelay: "4.4s" }}
                />

                {/* ── Box 3: memory & media (x: 558 to 768) ── */}
                <g
                  onClick={() => setSelectedStage(2)}
                  style={{ cursor: "pointer" }}
                  className="transition-transform hover:scale-[1.01]"
                >
                  {selectedStage === 2 && (
                    <rect
                      x="554"
                      y="20"
                      width="218"
                      height="154"
                      fill="#FF5C8A18"
                      stroke="#FF5C8A"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}
                  <path
                    className="dw"
                    pathLength="1"
                    d="M558 24 L768 24 L768 170 L558 170 Z"
                    fill={selectedStage === 2 ? "#FFF0B3" : "none"}
                    stroke={selectedStage === 2 ? "#FF5C8A" : "#0B3D2E"}
                    strokeWidth={selectedStage === 2 ? "3.5" : "2.5"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animationDelay: "5.1s" }}
                  />
                  <text
                    className="fi"
                    x="572"
                    y="62"
                    fontFamily="Caveat, cursive"
                    fontSize="22"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 2 ? "bold" : "normal"}
                    style={{ animationDelay: "5.6s" }}
                  >
                    memory &amp; mlx media
                  </text>
                  <text
                    className="fi"
                    x="572"
                    y="90"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "5.8s" }}
                  >
                    bitemporal fts5 + taint
                  </text>
                  <text
                    className="fi"
                    x="572"
                    y="118"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "6.0s" }}
                  >
                    flux / kontext / whisper
                  </text>
                  <text
                    className="fi"
                    x="572"
                    y="146"
                    fontFamily="Caveat, cursive"
                    fontSize="16"
                    fill="#FF5C8A"
                    fontWeight="bold"
                    style={{ animationDelay: "6.2s" }}
                  >
                    0 gb vram at rest
                  </text>
                  <text
                    className="fi"
                    x="663"
                    y="198"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="20"
                    fill={selectedStage === 2 ? "#FF5C8A" : "#0B3D2E"}
                    fontWeight="bold"
                    style={{ animationDelay: "6.4s" }}
                  >
                    03: state + multimodal
                  </text>
                </g>

                {/* Arrow 3 */}
                <path
                  className="dw"
                  pathLength="1"
                  d="M778 96 C796 88 812 104 828 96 M828 96 L818 88 M828 96 L818 104"
                  fill="none"
                  stroke="#FF5C8A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animationDelay: "6.8s" }}
                />

                {/* ── Box 4: eval & remote (x: 838 to 924) ── */}
                <g
                  onClick={() => setSelectedStage(3)}
                  style={{ cursor: "pointer" }}
                  className="transition-transform hover:scale-[1.01]"
                >
                  {selectedStage === 3 && (
                    <rect
                      x="834"
                      y="20"
                      width="94"
                      height="154"
                      fill="#FF5C8A18"
                      stroke="#FF5C8A"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}
                  <path
                    className="dw"
                    pathLength="1"
                    d="M838 24 L924 24 L924 170 L838 170 Z"
                    fill={selectedStage === 3 ? "#FFF0B3" : "none"}
                    stroke={selectedStage === 3 ? "#FF5C8A" : "#0B3D2E"}
                    strokeWidth={selectedStage === 3 ? "3.5" : "2.5"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animationDelay: "7.4s" }}
                  />
                  <text
                    className="fi"
                    x="881"
                    y="64"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="19"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 3 ? "bold" : "normal"}
                    style={{ animationDelay: "7.9s" }}
                  >
                    STUDIO
                  </text>
                  <text
                    className="fi"
                    x="881"
                    y="94"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="16"
                    fill="#0B3D2E"
                    style={{ animationDelay: "8.1s" }}
                  >
                    REMOTE
                  </text>
                  <text
                    className="fi"
                    x="881"
                    y="124"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="15"
                    fill="#FF5C8A"
                    fontWeight="bold"
                    style={{ animationDelay: "8.3s" }}
                  >
                    EVALS
                  </text>
                  <text
                    className="fi"
                    x="881"
                    y="198"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="18"
                    fill={selectedStage === 3 ? "#FF5C8A" : "#0B3D2E"}
                    fontWeight="bold"
                    style={{ animationDelay: "8.5s" }}
                  >
                    04: ship &amp; gate
                  </text>
                </g>
              </svg>
            </div>

            {/* ── INTERACTIVE BLUEPRINT INSPECTOR ── */}
            <div
              style={{
                marginTop: "16px",
                padding: "16px",
                background: "#06231A",
                color: "#FFD93B",
                border: "2px solid #0B3D2E",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              {/* Quick Jump Stage Tabs */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid #FFD93B33",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {habaneroStages.map((stg, i) => (
                    <button
                      key={stg.id}
                      type="button"
                      onClick={() => setSelectedStage(i)}
                      style={{
                        padding: "3px 8px",
                        fontSize: "11px",
                        fontFamily: "'Press Start 2P', monospace",
                        background: selectedStage === i ? "#FF5C8A" : "#0B3D2E",
                        color: selectedStage === i ? "#0B3D2E" : "#FFD93B",
                        border: "1px solid #FFD93B",
                        cursor: "pointer",
                      }}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
                <span style={{ fontSize: "11px", color: "#FF5C8A", fontWeight: "bold" }}>
                  SUBSYSTEM 0{selectedStage + 1} // {habaneroStages[selectedStage].title}
                </span>
              </div>

              {/* Stage Description & Live Monospace Code */}
              <div style={{ marginTop: "12px", fontSize: "12px", lineHeight: "1.6" }}>
                <p style={{ margin: "0 0 8px", color: "#FFFDF0" }}>
                  <span style={{ color: "#FF5C8A", fontWeight: "bold" }}>ROLE:</span>{" "}
                  {habaneroStages[selectedStage].role}
                </p>

                <div
                  style={{
                    background: "#03140F",
                    border: "1px solid #0B3D2E",
                    padding: "10px 12px",
                    margin: "8px 0",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "11px",
                    color: "#A7F3D0",
                    overflowX: "auto",
                    whiteSpace: "pre",
                  }}
                >
                  {habaneroStages[selectedStage].code}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginTop: "8px",
                    fontSize: "11px",
                    color: "#FFFDF0",
                  }}
                >
                  <div>
                    <span style={{ color: "#FFD93B", fontWeight: "bold" }}>INVARIANT:</span>{" "}
                    {habaneroStages[selectedStage].invariant}
                  </div>
                  <div>
                    <span style={{ color: "#FF5C8A", fontWeight: "bold" }}>GUARDRAIL:</span>{" "}
                    {habaneroStages[selectedStage].failureGuard}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── SECTION 2: WHAT I BUILT ── */}
          <div className="flex flex-wrap items-baseline justify-between mt-6 sm:mt-10 mb-1.5 sm:mb-2">
            <h2 className="m-0 font-hand text-3xl sm:text-4xl font-bold text-[#0B3D2E]">
              2. what i built
            </h2>
          </div>
          <p className="m-0 mb-3 sm:mb-4 font-hand text-lg sm:text-xl text-[#0B3D2E]">
            Local multimodal AI assistant and deterministic verification harness on 16 GB Apple Silicon:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5 sm:gap-3.5 mb-6 sm:mb-8">
            {habaneroChecklist.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 font-hand text-base sm:text-xl text-[#0B3D2E] py-0.5 sm:py-1"
              >
                <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-[#0B3D2E] bg-[#FFF8D6] shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 12 L9 18 L20 6"
                      stroke="#FF5C8A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="break-words">{item}</span>
              </div>
            ))}
          </div>

          {/* ── SECTION 3: PROBLEMS I HAD TO CRACK ── */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 mt-8 sm:mt-10 mb-3">
            <h2 className="m-0 font-hand text-3xl sm:text-4xl font-bold text-[#0B3D2E]">
              3. problems i had to crack
            </h2>
            <span className="font-mono text-[10px] sm:text-[11px] text-[#0B3D2E] font-bold">
              Click card to view root cause &amp; code diff
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:mb-10">
            {habaneroProblems.map((prob, i) => {
              const isExpanded = expandedProblem === i;
              return (
                <div
                  key={prob.tag}
                  onClick={() => setExpandedProblem(isExpanded ? null : i)}
                  className={`p-4 sm:p-5 cursor-pointer transition-all ${
                    isExpanded
                      ? "border-3 border-[#FF5C8A] bg-[#FFFDF0] shadow-[4px_4px_0_#0B3D2E] sm:shadow-[6px_6px_0_#0B3D2E] -translate-x-0.5 -translate-y-0.5"
                      : "border-2 border-dashed border-[#0B3D2E] bg-[#FFF8D6] shadow-[2px_2px_0_#0B3D2E22]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-[#FF5C8A] text-[#0B3D2E] font-mono font-bold text-base border-2 border-[#0B3D2E] shrink-0">
                        {prob.tag}
                      </span>
                      <span className="font-hand text-xl sm:text-2xl font-bold text-[#0B3D2E] truncate">
                        {prob.title}
                      </span>
                    </div>
                    <span
                      className={`font-pixel text-[8px] px-1.5 py-1 shrink-0 ${
                        isExpanded ? "bg-[#FF5C8A] text-[#0B3D2E]" : "bg-[#0B3D2E] text-[#FFD93B]"
                      }`}
                    >
                      {isExpanded ? "▲ HIDE" : "▼ DIFF"}
                    </span>
                  </div>

                  <p className="m-0 mb-2.5 font-hand text-lg sm:text-xl leading-snug text-[#0B3D2E]">
                    {prob.summary}
                  </p>

                  {/* Expandable Engineering Code Diff Drawer */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t-2 border-dashed border-[#0B3D2E44]">
                      <span className="block font-mono text-[10px] font-bold text-[#0B3D2E] mb-1">
                        FIX DIFF &amp; ARCHITECTURE NOTES:
                      </span>
                      <pre className="m-0 p-2.5 sm:p-3 bg-[#06231A] text-[#A7F3D0] font-mono text-[10px] sm:text-[11px] leading-relaxed border border-[#0B3D2E] overflow-x-auto max-w-full whitespace-pre-wrap break-words">
                        {prob.codeDiff}
                      </pre>
                      <p className="mt-2 mb-0 font-mono text-[10px] text-[#0B3D2E] font-bold">
                        <span className="text-[#FF5C8A]">TAKEAWAY:</span> {prob.takeaway}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── FOOTER: TILTED STICKY NOTE & METADATA TABLE ── */}
          <div className="mt-8 sm:mt-11 pt-5 sm:pt-6 border-t-3 border-[#0B3D2E] flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-6">
            <div
              className="bg-[#FFF8D6] border-3 border-[#FF5C8A] p-3 sm:p-4 max-w-full sm:max-w-[460px] -rotate-1 sm:-rotate-2 shadow-[4px_4px_0_#0B3D2E] sm:shadow-[6px_6px_0_#0B3D2E] hover:rotate-0 hover:scale-[1.01] transition-transform cursor-pointer"
              title="Habanero engineering notes"
            >
              <p className="m-0 font-hand text-lg sm:text-xl leading-snug text-[#0B3D2E]">
                <strong>0 GB VRAM AT REST.</strong> Local-first execution on 16 GB Apple Silicon with deterministic checks, statistical eval gating, and Tailscale remote control.
              </p>
            </div>

            <table className="border-collapse font-mono text-[11px] sm:text-xs border-2 border-[#0B3D2E] bg-[#FFF8D6] self-start sm:self-auto w-full sm:w-auto">
              <tbody>
                <tr>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">PROJECT</td>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">
                    HABANERO (UNDER DEV)
                  </td>
                </tr>
                <tr>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">ARCHITECT</td>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">
                    BIDYA B. NANDA
                  </td>
                </tr>
                <tr>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">STATUS</td>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">
                    ACTIVE R&amp;D // LOCAL AI HARNESS
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
