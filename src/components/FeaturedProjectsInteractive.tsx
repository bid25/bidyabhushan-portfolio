"use client";

import { useState } from "react";
import Link from "next/link";
import { PixelBroccoli } from "@/components/PixelBroccoli";
import { PixelZucchini } from "@/components/PixelZucchini";
import { PixelHabanero } from "@/components/PixelHabanero";

type TabId = "broccoli" | "zucchini-linux" | "habanero";

export function FeaturedProjectsInteractive() {
  const [activeTab, setActiveTab] = useState<TabId>("broccoli");

  // Broccoli Interactive State: Macro goal calculator & tolerance matrix
  const [macroGoal, setMacroGoal] = useState<"cut" | "maintain" | "bulk">("maintain");
  const [targetWeightKg, setTargetWeightKg] = useState<number>(72);

  // Compute live nutritional targets based on goal & weight
  const calories =
    macroGoal === "cut"
      ? Math.round(targetWeightKg * 29 - 400)
      : macroGoal === "bulk"
      ? Math.round(targetWeightKg * 34 + 350)
      : Math.round(targetWeightKg * 32);

  const proteinGrams = Math.round(targetWeightKg * 2.1);
  const fatsGrams = Math.round((calories * 0.25) / 9);
  const carbsGrams = Math.max(0, Math.round((calories - proteinGrams * 4 - fatsGrams * 9) / 4));
  const minTolerance = Math.round(calories * 0.96);
  const maxTolerance = Math.round(calories * 1.04);

  // Zucchini Linux Interactive State: Command runner
  const [linuxCmd, setLinuxCmd] = useState<"neofetch" | "lsblk" | "dmesg" | "cmdline">("neofetch");

  // Habanero Interactive State: Pipeline & Multimodal Harness Inspector
  const [selectedHabaneroTask, setSelectedHabaneroTask] = useState<"router" | "verify" | "media-remote">("router");
  const [activeDagWave, setActiveDagWave] = useState<number>(0);
  const [isWaveRunning, setIsWaveRunning] = useState<boolean>(false);

  const habaneroPresets = {
    "router": {
      name: "Dual-Speed Router & Memory",
      target: "core/router.ts + core/engine.ts",
      workOrder: "ADAPTIVE COMPUTE",
      contractHash: "sqlite-fts5-bitemporal",
      invariants: "System 1 (<1s direct) vs System 2 ([THINK_ON]) · 0 GB idle",
      ramUsage: "0.00",
      waves: [
        {
          id: 0,
          badge: "CLASSIFY",
          command: "habanero chat // auto-router intent + compute plan",
          log: "Routes natural prompt across chat, vision, media, or verified code/UI",
          status: "System 1 selected for quick Mac actions; System 2 for multi-step debugging",
        },
        {
          id: 1,
          badge: "MEMORY",
          command: "core/memory.ts // bitemporal SQLite FTS5 BM25 retrieval",
          log: "Queries active, non-tainted memory rows (valid_from / invalid_at guarded)",
          status: "Untrusted web/shell outputs isolated; secret redaction applied before disk",
        },
        {
          id: 2,
          badge: "EXECUTE",
          command: "habanero tools // sandboxed macOS actions & local vault",
          log: "Runs local vault FTS5 search, shell/file reads, reminders, screen inspection",
          status: "Tool policy evaluated; privacy-excluded repos blocked before file read",
        },
        {
          id: 3,
          badge: "UNLOAD",
          command: "lms unload --all // idle timeout or post-run hook",
          log: "Explicitly evicts loaded MLX model from unified memory after task finishes",
          status: "Verified: 0 GB VRAM at rest on 16 GB Apple Silicon (0 OS swap thrash)",
        },
      ],
    },
    "verify": {
      name: "Verified Code & UI Harness",
      target: "core/pipeline.ts + core/verify.ts",
      workOrder: "VERIFY-REPAIR",
      contractHash: "plan-n-verify-select",
      invariants: "clang -Werror · Python AST · SQLite FTS5 · Playwright WCAG",
      ramUsage: "8.99",
      waves: [
        {
          id: 0,
          badge: "PLAN",
          command: "habanero run \"responsive telemetry panel\" --n 2",
          log: "14B coder emits structured plan + acceptance checks before synthesis",
          status: "Samples N independent candidates across temperature schedules",
        },
        {
          id: 1,
          badge: "VERIFY",
          command: "core/verify.ts // clang · python3 · sqlite3 · playwright",
          log: "Checks C11 -Werror + ASan/UBSan, Python AST, or 375x812 Playwright overflow",
          status: "Computes real per-element WCAG contrast (>=4.5:1 body, >=3.0:1 large)",
        },
        {
          id: 2,
          badge: "REPAIR",
          command: "core/pipeline.ts // bounded critique + diagnostic retry",
          log: "Feeds exact compiler stderr or DOM overflow rects into targeted fix pass",
          status: "Rejects regressions; enforces rubric score & deterministic invariants",
        },
        {
          id: 3,
          badge: "SELECT",
          command: "verify.score * 0.6 + (rubric / 10) * 0.4",
          log: "Promotes verified artifact + writes meta.json; triggers lms unload --all",
          status: "Passed objective gates without cloud APIs -> back to 0 GB VRAM at rest",
        },
      ],
    },
    "media-remote": {
      name: "MLX Media & Tailscale Remote",
      target: "media/image.py + core/remote.ts",
      workOrder: "MULTIMODAL",
      contractHash: "flux-kontext-whisper-pin",
      invariants: "Strict sequential model lock + 6-digit PIN Tailscale HTTPS",
      ramUsage: "0.00",
      waves: [
        {
          id: 0,
          badge: "VOICE",
          command: "habanero listen --mic 6 // mlx-whisper local STT",
          log: "Records macOS mic WAV and transcribes locally on Apple Silicon MLX (~481 MB)",
          status: "Feeds audio prompt directly into chat, image, video, or verified code flow",
        },
        {
          id: 1,
          badge: "VISION / GEN",
          command: "habanero image / edit // FLUX.1-schnell & Kontext 4-bit",
          log: "Unloads LLM first, then runs mflux 4-bit generation or identity-safe edits",
          status: "Sequential run lock prevents concurrent model loads from stalling swap",
        },
        {
          id: 2,
          badge: "VIDEO",
          command: "habanero video / --motion // DIS flow + Playwright __frame(t)",
          log: "Warps FLUX keyframes via OpenCV optical flow or steps deterministic HTML frames",
          status: "Encodes H.264 MP4 + contact sheet cleanly via ffmpeg VideoToolbox",
        },
        {
          id: 3,
          badge: "REMOTE",
          command: "core/remote.ts // Tailscale Serve HTTPS + 6-digit PIN",
          log: "Mobile client pairs via PIN -> HMAC-SHA256 HttpOnly cookie + CSRF guard",
          status: "Full Mac studio control from phone with brute-force rate limiting",
        },
      ],
    },
  };

  const activeHabaneroData = habaneroPresets[selectedHabaneroTask];
  const currentDagWave = activeHabaneroData.waves[activeDagWave] || activeHabaneroData.waves[0];

  const handleRunFullPipeline = () => {
    setIsWaveRunning(true);
    setActiveDagWave(0);
    setTimeout(() => {
      setActiveDagWave(1);
      setTimeout(() => {
        setActiveDagWave(2);
        setTimeout(() => {
          setActiveDagWave(3);
          setIsWaveRunning(false);
        }, 400);
      }, 400);
    }, 400);
  };

  return (
    <section className="pt-10 pb-10 sm:pt-20 sm:pb-16 relative">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-2.5 sm:gap-5 mb-5 sm:mb-8">
        <div className="flex flex-wrap items-end gap-2.5 sm:gap-4">
          <h2 className="m-0 font-pixel text-lg sm:text-2xl bg-[#FFF6C2] border-3 sm:border-4 border-[#0B3D2E] px-3.5 sm:px-4 py-2 sm:py-3 shadow-[4px_4px_0_#0B3D2E] sm:shadow-[6px_6px_0_#0B3D2E] text-[#0B3D2E]">
            FEATURED PROJECTS
          </h2>
          <span className="font-hand text-xl sm:text-3xl -rotate-2 text-[#0B3D2E]">
            ← click card to preview · click details to read case study
          </span>
        </div>
        <div className="font-pixel text-[9px] sm:text-[11px] bg-[#0B3D2E] text-[#FFD93B] px-2.5 sm:px-3 py-1.5 sm:py-2 border-2 border-[#0B3D2E]">
          MODE: INTERACTIVE_RUNNER
        </div>
      </div>

      {/* ── 3-CARD PROJECT SELECTOR (AT TOP) ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6 mb-5 sm:mb-8">
        {/* Card 1: Broccoli */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("broccoli")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("broccoli");
            }
          }}
          className={`group block border-3 sm:border-4 border-[#0B3D2E] p-3.5 sm:p-5 cursor-pointer transition-all relative ${
            activeTab === "broccoli"
              ? "bg-[#0B3D2E] text-[#FFFDF0] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[8px_8px_0_#FF5C8A] -translate-y-0.5 sm:-translate-y-1"
              : "bg-[#FFF6C2] text-[#0B3D2E] shadow-[4px_4px_0_#0B3D2E] sm:shadow-[5px_5px_0_#0B3D2E] hover:bg-[#2F9E5E] hover:text-[#FFFDF0]"
          }`}
        >
          <span
            className={`absolute -top-3.5 right-4 font-pixel text-[9px] px-2 py-1 border border-[#0B3D2E] ${
              activeTab === "broccoli"
                ? "bg-[#FFD93B] text-[#0B3D2E]"
                : "bg-[#0B3D2E] text-[#FFD93B]"
            }`}
          >
            01 · VNEAR LABS
          </span>
          <div
            className={`font-pixel text-[11px] inline-block px-2 py-0.5 mb-2 ${
              activeTab === "broccoli"
                ? "bg-[#FF5C8A] text-[#0B3D2E] font-bold"
                : "bg-[#0B3D2E] text-[#FF5C8A] group-hover:bg-[#FFF6C2] group-hover:text-[#0B3D2E]"
            }`}
          >
            NUTRITION INSTRUMENT
          </div>
          <h3
            className={`my-1 font-pixel text-lg ${
              activeTab === "broccoli" ? "text-[#FFFDF0]" : "text-[#0B3D2E] group-hover:text-[#FFFDF0]"
            }`}
          >
            1. BROCCOLI
          </h3>
          <p
            className={`m-0 mb-4 font-mono text-xs leading-relaxed ${
              activeTab === "broccoli" ? "text-[#FFFDF0]/90" : "text-[#0B3D2E] group-hover:text-[#FFFDF0]/90"
            }`}
          >
            Caloric &amp; composition tracker shipped to Google Play under Vnear Labs. 60 FPS dial physics and offline SQLite.
          </p>
          <div
            className={`font-bold border-t-2 border-dashed pt-2.5 sm:pt-3 text-xs flex items-center justify-between gap-2 ${
              activeTab === "broccoli"
                ? "border-[#FFD93B]/50 text-[#FFD93B]"
                : "border-[#0B3D2E] text-[#0B3D2E] group-hover:text-[#FFFDF0] group-hover:border-[#FFFDF0]/50"
            }`}
          >
            <span className="font-pixel text-[9px] sm:text-[10px]">
              {activeTab === "broccoli" ? "● ACTIVE PREVIEW" : "ACTIVATE SIMULATOR"}
            </span>
            <Link
              href="/projects/broccoli"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: activeTab === "broccoli" ? "#FFD93B" : "#0B3D2E",
                color: activeTab === "broccoli" ? "#0B3D2E" : "#FFD93B",
              }}
              className="btn font-pixel text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 border-2 border-[#0B3D2E] transition-all inline-flex items-center gap-1 shadow-[3px_3px_0_#0B3D2E] hover:scale-105 whitespace-nowrap shrink-0"
            >
              DETAILS →
            </Link>
          </div>
        </div>

        {/* Card 2: Zucchini Linux */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("zucchini-linux")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("zucchini-linux");
            }
          }}
          className={`group block border-3 sm:border-4 border-[#0B3D2E] p-3.5 sm:p-5 cursor-pointer transition-all relative ${
            activeTab === "zucchini-linux"
              ? "bg-[#0B3D2E] text-[#FFFDF0] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[8px_8px_0_#FF5C8A] -translate-y-0.5 sm:-translate-y-1"
              : "bg-[#FFF6C2] text-[#0B3D2E] shadow-[4px_4px_0_#0B3D2E] sm:shadow-[5px_5px_0_#0B3D2E] hover:bg-[#FF5C8A] hover:text-[#0B3D2E]"
          }`}
        >
          <span className="absolute -top-3.5 right-4 bg-[#FF5C8A] text-[#0B3D2E] font-pixel text-[9px] px-2 py-1 border border-[#0B3D2E] font-bold">
            02 · HARDWARE
          </span>
          <div
            className={`font-pixel text-[11px] inline-block px-2 py-0.5 mb-2 ${
              activeTab === "zucchini-linux"
                ? "bg-[#FFD93B] text-[#0B3D2E] font-bold"
                : "bg-[#0B3D2E] text-[#FFD93B] group-hover:bg-[#0B3D2E] group-hover:text-[#FFD93B]"
            }`}
          >
            ARM64 LINUX
          </div>
          <h3
            className={`my-1 font-pixel text-lg ${
              activeTab === "zucchini-linux" ? "text-[#FFFDF0]" : "text-[#0B3D2E] group-hover:text-[#0B3D2E]"
            }`}
          >
            2. ZUCCHINI-LINUX
          </h3>
          <p
            className={`m-0 mb-4 font-mono text-xs leading-relaxed ${
              activeTab === "zucchini-linux" ? "text-[#FFFDF0]/90" : "text-[#0B3D2E] group-hover:text-[#0B3D2E]/90"
            }`}
          >
            Arch Linux and LineageOS from one boot menu on a locked Samsung tablet, built on Y. Shahrabani&apos;s SM-T290 work
          </p>
          <div
            className={`font-bold border-t-2 border-dashed pt-2.5 sm:pt-3 text-xs flex items-center justify-between gap-2 ${
              activeTab === "zucchini-linux"
                ? "border-[#FFD93B]/50 text-[#FFD93B]"
                : "border-[#0B3D2E] text-[#0B3D2E] group-hover:border-[#0B3D2E]/50"
            }`}
          >
            <span className="font-pixel text-[9px] sm:text-[10px]">
              {activeTab === "zucchini-linux" ? "● ACTIVE PREVIEW" : "ACTIVATE CONSOLE"}
            </span>
            <Link
              href="/projects/zucchini-linux"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: activeTab === "zucchini-linux" ? "#FF5C8A" : "#0B3D2E",
                color: activeTab === "zucchini-linux" ? "#0B3D2E" : "#FFD93B",
              }}
              className="btn font-pixel text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 border-2 border-[#0B3D2E] transition-all inline-flex items-center gap-1 shadow-[3px_3px_0_#0B3D2E] hover:scale-105 whitespace-nowrap shrink-0"
            >
              DETAILS →
            </Link>
          </div>
        </div>

        {/* Card 3: Habanero Engine */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("habanero")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("habanero");
            }
          }}
          className={`group block border-3 sm:border-4 border-[#0B3D2E] p-3.5 sm:p-5 cursor-pointer transition-all relative ${
            activeTab === "habanero"
              ? "bg-[#0B3D2E] text-[#FFFDF0] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[8px_8px_0_#FF5C8A] -translate-y-0.5 sm:-translate-y-1"
              : "bg-[#FFF6C2] text-[#0B3D2E] shadow-[4px_4px_0_#0B3D2E] sm:shadow-[5px_5px_0_#0B3D2E] hover:bg-[#FFD93B] hover:text-[#0B3D2E]"
          }`}
        >
          <span
            className={`absolute -top-3.5 right-4 font-pixel text-[9px] px-2 py-1 border border-[#0B3D2E] ${
              activeTab === "habanero"
                ? "bg-[#FFD93B] text-[#0B3D2E]"
                : "bg-[#0B3D2E] text-[#FFD93B]"
            }`}
          >
            03 · LOCAL AI
          </span>
          <div
            className={`font-pixel text-[11px] inline-block px-2 py-0.5 mb-2 ${
              activeTab === "habanero"
                ? "bg-[#FF5C8A] text-[#0B3D2E] font-bold"
                : "bg-[#0B3D2E] text-[#FF5C8A] group-hover:bg-[#0B3D2E] group-hover:text-[#FF5C8A]"
            }`}
          >
            APPLE SILICON HARNESS
          </div>
          <h3
            className={`my-1 font-pixel text-lg ${
              activeTab === "habanero" ? "text-[#FFFDF0]" : "text-[#0B3D2E] group-hover:text-[#0B3D2E]"
            }`}
          >
            3. HABANERO
          </h3>
          <p
            className={`m-0 mb-4 font-mono text-xs leading-relaxed ${
              activeTab === "habanero" ? "text-[#FFFDF0]/90" : "text-[#0B3D2E] group-hover:text-[#0B3D2E]/90"
            }`}
          >
            Local multimodal AI assistant &amp; verified engineering harness on 16 GB Apple Silicon with 0 GB VRAM at rest.
          </p>
          <div
            className={`font-bold border-t-2 border-dashed pt-2.5 sm:pt-3 text-xs flex items-center justify-between gap-2 ${
              activeTab === "habanero"
                ? "border-[#FFD93B]/50 text-[#FFD93B]"
                : "border-[#0B3D2E] text-[#0B3D2E] group-hover:border-[#0B3D2E]/50"
            }`}
          >
            <span className="font-pixel text-[9px] sm:text-[10px]">
              {activeTab === "habanero" ? "● ACTIVE PREVIEW" : "ACTIVATE HARNESS"}
            </span>
            <Link
              href="/projects/habanero"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: activeTab === "habanero" ? "#FFD93B" : "#0B3D2E",
                color: activeTab === "habanero" ? "#0B3D2E" : "#FFD93B",
              }}
              className="btn font-pixel text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 border-2 border-[#0B3D2E] transition-all inline-flex items-center gap-1 shadow-[3px_3px_0_#0B3D2E] hover:scale-105 whitespace-nowrap shrink-0"
            >
              DETAILS →
            </Link>
          </div>
        </div>
      </div>

      {/* ── ACTIVE SHOWCASE CONTAINER (CRISP, ZERO DULL FADE TEXTURE) ── */}
      <div className="relative">
        {/* 1. BROCCOLI STAGE */}
        {activeTab === "broccoli" && (
          <div className="card border-3 sm:border-4 border-[#0B3D2E] bg-[#0B3D2E] text-[#FFD93B] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[12px_12px_0_#FF5C8A] p-3.5 sm:p-7 md:p-8 relative">
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-b-2 sm:border-b-3 border-[#FFD93B]/30 pb-3 sm:pb-4 mb-4 sm:mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel text-[10px] bg-[#FFD93B] text-[#0B3D2E] px-2 py-1">
                  PROJECT 01 OF 03
                </span>
                <span className="font-pixel text-[10px] bg-[#FF5C8A] text-[#0B3D2E] px-2 py-1 font-bold">
                  VNEAR LABS · PLAY STORE
                </span>
                <span className="font-mono text-xs text-[#FFD93B]/80 ml-2">
                  // REACT NATIVE · REANIMATED 3 · SQLITE
                </span>
              </div>
              <div className="font-pixel text-xs text-[#FF5C8A] hidden sm:block">
                TAP GOALS TO TEST CALCULATOR ↓
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
              <div>
                <h3 className="m-0 font-pixel text-2xl sm:text-3xl lg:text-4xl text-[#FFD93B] leading-tight">
                  BROCCOLI<span className="bl text-[#FF5C8A]">_</span>
                </h3>
                <p className="mt-3 mb-6 text-sm sm:text-base font-mono text-[#FFD93B]/90 leading-relaxed">
                  Caloric &amp; body composition tracker built under Vnear Labs. Shipped to Google Play worldwide with local SQLite offline persistence and 60 FPS dial physics.
                </p>

                {/* Interactive Macro & Tolerance Matrix Simulator */}
                <div className="bg-[#FFF6C2] text-[#0B3D2E] border-3 border-[#0B3D2E] p-4 sm:p-5 shadow-[6px_6px_0_#FFD93B] mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-pixel text-[11px] text-[#0B3D2E]">
                      [ LIVE CALCULATOR: MACRO TOLERANCE MATRIX ]
                    </span>
                    <span className="font-mono text-[10px] text-[#0B3D2E]/80">
                      WEIGHT: {targetWeightKg} KG
                    </span>
                  </div>

                  {/* Goal Mode Buttons */}
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 mb-4">
                    <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={() => setMacroGoal("cut")}
                        className={`font-pixel text-[9px] sm:text-xs px-1.5 sm:px-3 py-1.5 border-2 border-[#0B3D2E] cursor-pointer transition-colors whitespace-nowrap ${
                          macroGoal === "cut"
                            ? "bg-[#FF5C8A] text-[#0B3D2E] font-bold"
                            : "bg-white text-[#0B3D2E] hover:bg-[#FFD93B]"
                        }`}
                      >
                        <span className="sm:hidden">CUT -400</span>
                        <span className="hidden sm:inline">[ CUT -400 KCAL ]</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMacroGoal("maintain")}
                        className={`font-pixel text-[9px] sm:text-xs px-1.5 sm:px-3 py-1.5 border-2 border-[#0B3D2E] cursor-pointer transition-colors whitespace-nowrap ${
                          macroGoal === "maintain"
                            ? "bg-[#0B3D2E] text-[#FFD93B] font-bold"
                            : "bg-white text-[#0B3D2E] hover:bg-[#FFD93B]"
                        }`}
                      >
                        <span className="sm:hidden">MAINTAIN</span>
                        <span className="hidden sm:inline">[ MAINTAIN ]</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMacroGoal("bulk")}
                        className={`font-pixel text-[9px] sm:text-xs px-1.5 sm:px-3 py-1.5 border-2 border-[#0B3D2E] cursor-pointer transition-colors whitespace-nowrap ${
                          macroGoal === "bulk"
                            ? "bg-[#FFD93B] text-[#0B3D2E] font-bold"
                            : "bg-white text-[#0B3D2E] hover:bg-[#FFD93B]"
                        }`}
                      >
                        <span className="sm:hidden">BULK +350</span>
                        <span className="hidden sm:inline">[ BULK +350 KCAL ]</span>
                      </button>
                    </div>

                    {/* Weight steppers */}
                    <div className="flex items-center justify-end gap-1.5 sm:ml-auto">
                      <span className="font-mono text-[10px] font-bold text-[#0B3D2E]/80 sm:hidden">
                        WT:
                      </span>
                      <button
                        type="button"
                        onClick={() => setTargetWeightKg((w) => Math.max(45, w - 2))}
                        className="font-pixel text-[10px] px-2.5 py-1 bg-white border-2 border-[#0B3D2E] cursor-pointer hover:bg-[#FFD93B]"
                        title="Decrease weight"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => setTargetWeightKg((w) => Math.min(130, w + 2))}
                        className="font-pixel text-[10px] px-2.5 py-1 bg-white border-2 border-[#0B3D2E] cursor-pointer hover:bg-[#FFD93B]"
                        title="Increase weight"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Computed Target & Tolerance Output */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-center mb-3">
                    <div className="bg-white border-2 border-[#0B3D2E] p-2">
                      <div className="font-pixel text-[9px] text-[#0B3D2E]/70">CALORIES</div>
                      <div className="font-pixel text-base text-[#0B3D2E]">{calories}</div>
                      <div className="font-mono text-[9px] text-[#0B3D2E]/60">kcal / day</div>
                    </div>
                    <div className="bg-white border-2 border-[#0B3D2E] p-2">
                      <div className="font-pixel text-[9px] text-[#0B3D2E]/70">PROTEIN</div>
                      <div className="font-pixel text-base text-[#0B3D2E]">{proteinGrams}g</div>
                      <div className="font-mono text-[9px] text-[#0B3D2E]/60">2.1g / kg</div>
                    </div>
                    <div className="bg-white border-2 border-[#0B3D2E] p-2">
                      <div className="font-pixel text-[9px] text-[#0B3D2E]/70">CARBS</div>
                      <div className="font-pixel text-base text-[#0B3D2E]">{carbsGrams}g</div>
                      <div className="font-mono text-[9px] text-[#0B3D2E]/60">complex</div>
                    </div>
                    <div className="bg-white border-2 border-[#0B3D2E] p-2">
                      <div className="font-pixel text-[9px] text-[#0B3D2E]/70">FATS</div>
                      <div className="font-pixel text-base text-[#0B3D2E]">{fatsGrams}g</div>
                      <div className="font-mono text-[9px] text-[#0B3D2E]/60">essential</div>
                    </div>
                  </div>

                  {/* Tolerance band explanation */}
                  <div className="border-t-2 border-dashed border-[#0B3D2E]/40 pt-2 font-mono text-[11px] flex flex-wrap items-center justify-between gap-1 text-[#0B3D2E]">
                    <span>
                      <strong>Honest Range:</strong> {minTolerance} - {maxTolerance} kcal (±4% error tolerance)
                    </span>
                    <span className="font-pixel text-[9px] text-[#0B3D2E] bg-[#FFD93B] px-1">
                      REAL BIOFEEDBACK
                    </span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/projects/broccoli"
                    style={{ backgroundColor: "#FFD93B", color: "#0B3D2E" }}
                    className="btn inline-flex items-center justify-center px-5 py-3 font-bold font-mono border-4 border-[#0B3D2E] shadow-[6px_6px_0_#FF5C8A] w-full sm:w-auto"
                  >
                    READ CASE STUDY →
                  </Link>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.bidyabhushan.mobile&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: "#FFF6C2", color: "#0B3D2E" }}
                    className="btn inline-flex items-center justify-center px-5 py-3 font-bold font-mono border-4 border-[#0B3D2E] shadow-[6px_6px_0_#FFD93B] w-full sm:w-auto"
                  >
                    GET ON GOOGLE PLAY ↗
                  </a>
                </div>
              </div>

              {/* Graphic Display (desktop split column) */}
              <div className="hidden lg:flex flex-col items-center justify-center">
                <div className="bg-[#FFF8D6] border-4 border-[#0B3D2E] p-6 sm:p-8 shadow-[8px_8px_0_#0B3D2E]">
                  <PixelBroccoli width={180} height={180} />
                </div>
                <div className="mt-3 font-pixel text-[10px] text-[#FFD93B] text-center">
                  CALORIC INSTRUMENT · SHIPPED WORLDWIDE
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. ZUCCHINI-LINUX STAGE */}
        {activeTab === "zucchini-linux" && (
          <div className="card border-3 sm:border-4 border-[#0B3D2E] bg-[#06231A] text-[#FFD93B] shadow-[5px_5px_0_#FFD93B] sm:shadow-[12px_12px_0_#FFD93B] p-3.5 sm:p-7 md:p-8 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-b-2 sm:border-b-3 border-[#FFD93B]/30 pb-3 sm:pb-4 mb-4 sm:mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel text-[10px] bg-[#FFD93B] text-[#06231A] px-2 py-1 font-bold">
                  PROJECT 02 OF 03
                </span>
                <span className="font-pixel text-[10px] bg-[#FF5C8A] text-[#0B3D2E] px-2 py-1 font-bold">
                  ACTIVE // HARDWARE BRING-UP
                </span>
                <span className="font-mono text-xs text-[#FFD93B]/80 ml-2">
                  // QUALCOMM SDM429 · ARM64 MAINLINE · LK2ND
                </span>
              </div>
              <div className="font-pixel text-xs text-[#FF5C8A] hidden sm:block">
                CLICK COMMAND TO EXECUTE ↓
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center relative z-10 font-mono">
              <div>
                <h3 className="m-0 font-pixel text-2xl sm:text-3xl lg:text-4xl text-[#FFD93B] leading-tight">
                  ZUCCHINI-LINUX<span className="bl text-[#FF5C8A]">_</span>
                </h3>
                <p className="mt-3 mb-5 text-sm sm:text-base text-[#FFD93B]/90 leading-relaxed">
                  Arch Linux ARM (XFCE) and LineageOS 23.2 (Android 16) boot from one lk2nd menu on a Samsung Galaxy Tab A 8.0 LTE (SM-T295, Snapdragon 429) using one shared Linux 7.2.8 kernel build, built on Yaron Shahrabani&apos;s SM-T290 work without writing Samsung&apos;s bootloader or changing the partition table.
                </p>

                {/* Interactive Summary Inspector */}
                <div className="bg-[#0B3D2E] border-3 border-[#FFD93B] p-4 sm:p-5 shadow-[6px_6px_0_#FF5C8A] mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-[#FFD93B]/30 pb-2">
                    <span className="font-pixel text-[11px] text-[#FFD93B]">
                      [ CLICK TAB TO INSPECT PROJECT FACTS ]
                    </span>
                    <span className="font-mono text-[10px] text-[#FF5C8A]">
                      TARGET: SM-T295
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {[
                      { cmd: "neofetch", label: "$ overview" },
                      { cmd: "lsblk", label: "$ boot-flow" },
                      { cmd: "dmesg", label: "$ findings" },
                      { cmd: "cmdline", label: "$ limits" },
                    ].map((item) => (
                      <button
                        key={item.cmd}
                        type="button"
                        onClick={() => setLinuxCmd(item.cmd as any)}
                        className={`font-mono text-xs px-2.5 py-1 border cursor-pointer transition-colors ${
                          linuxCmd === item.cmd
                            ? "bg-[#FF5C8A] text-[#0B3D2E] border-[#FF5C8A] font-bold"
                            : "bg-[#06231A] text-[#FFD93B] border-[#FFD93B]/60 hover:bg-[#FFD93B] hover:text-[#0B3D2E]"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Terminal Screen Output */}
                  <div className="bg-[#041812] border-2 border-[#0B3D2E] p-3 text-xs leading-relaxed overflow-x-auto min-h-[140px] font-mono">
                    {linuxCmd === "neofetch" && (
                      <div className="space-y-1 text-[#FFD93B]">
                        <div className="text-[#FF5C8A]">zucchini-linux (Samsung Galaxy Tab A 8.0 LTE, SM-T295)</div>
                        <div>----------------------------------------------------</div>
                        <div>OSes:       Arch Linux ARM (XFCE) &amp; LineageOS 23.2 (Android 16)</div>
                        <div>Kernel:     One shared Linux 7.2.8 kernel build</div>
                        <div>Boot menu:  Single lk2nd menu (Samsung bootloader never written)</div>
                        <div>Upstream:   Built on Y. Shahrabani&apos;s SM-T290 work (github.com/yarons)</div>
                        <div className="text-[#2F9E5E] pt-1">[ OK: PARTITION TABLE UNCHANGED · STOCK RECOVERY UNTOUCHED ]</div>
                      </div>
                    )}

                    {linuxCmd === "lsblk" && (
                      <div className="space-y-1 text-[#FFD93B]">
                        <div className="text-[#FF5C8A]">BOOT FLOW (NO REPARTITIONING)</div>
                        <div>1. Samsung stock bootloader stays untouched (Download Mode works)</div>
                        <div>2. lk2nd presents one boot menu for both operating systems</div>
                        <div>3. Arch Linux ARM boots via extlinux on a shared partition</div>
                        <div>4. LineageOS 23.2 boots from a second image in the boot partition</div>
                        <div className="text-[#2F9E5E] pt-1">[ NOTE: PMIC ID TESTED AS A NEGATIVE RESULT (3/3 BOTH WAYS) ]</div>
                      </div>
                    )}

                    {linuxCmd === "dmesg" && (
                      <div className="space-y-1 text-[#FFD93B]">
                        <div className="text-[#FF5C8A]">HEADLINE FINDINGS (SINGLE UNIT, 2026-11-24, APPROX.)</div>
                        <div>Idle RAM:    ~12% lower on Arch (~990 vs ~1130 MiB on LineageOS)</div>
                        <div>Swap note:   LineageOS also keeps ~190 MiB in compressed swap</div>
                        <div>Boot speed:  Arch reaches its desktop ~30 s sooner (endpoints differ)</div>
                        <div className="text-[#2F9E5E]">OpenGL ES:   Mesa freedreno (FD505), score ~114 at 800x600</div>
                      </div>
                    )}

                    {linuxCmd === "cmdline" && (
                      <div className="space-y-1 text-[#FFD93B]">
                        <div className="text-[#FF5C8A]">WHAT IS NOT WORKING / NOT VERIFIED YET</div>
                        <div>Audio:       Not working on this kernel (no sound card)</div>
                        <div>Unverified:  Cameras, sensors, LTE, suspend, unplugged power-off</div>
                        <div>Not measured: Power draw, battery life, stock One UI comparison</div>
                        <div>Scope:       Single unit only; longer write-up in preparation</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/projects/zucchini-linux"
                    style={{ backgroundColor: "#FF5C8A", color: "#0B3D2E" }}
                    className="btn inline-flex items-center justify-center px-5 py-3 font-bold font-mono border-4 border-[#FFD93B] shadow-[6px_6px_0_#FFD93B] w-full sm:w-auto"
                  >
                    PROJECT SUMMARY →
                  </Link>
                  <Link
                    href="/blog/sm-t295-linux-bringup"
                    style={{ backgroundColor: "#FFF6C2", color: "#0B3D2E" }}
                    className="btn inline-flex items-center justify-center px-5 py-3 font-bold font-mono border-4 border-[#0B3D2E] shadow-[6px_6px_0_#FF5C8A] w-full sm:w-auto"
                  >
                    READ BUILD LOG →
                  </Link>
                </div>
              </div>

              {/* Graphic Display (desktop split column) */}
              <div className="hidden lg:flex flex-col items-center justify-center">
                <div className="bg-[#041812] border-4 border-[#FF5C8A] p-6 sm:p-8 shadow-[8px_8px_0_#FF5C8A]">
                  <PixelZucchini width={220} height={90} rotate={-4} />
                </div>
                <div className="mt-3 font-pixel text-[10px] text-[#FF5C8A] text-center">
                  ONE LK2ND MENU · SHARED LINUX 7.2.8 KERNEL
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. HABANERO ENGINE STAGE */}
        {activeTab === "habanero" && (
          <div className="card border-3 sm:border-4 border-[#0B3D2E] bg-[#FFF8D6] text-[#0B3D2E] shadow-[5px_5px_0_#0B3D2E] sm:shadow-[12px_12px_0_#0B3D2E] p-3.5 sm:p-7 md:p-8 relative">
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-b-2 sm:border-b-3 border-[#0B3D2E]/20 pb-3 sm:pb-4 mb-4 sm:mb-6">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-pixel text-[9px] sm:text-[10px] bg-[#0B3D2E] text-[#FFD93B] px-2 py-1">
                  PROJECT 03 OF 03
                </span>
                <span className="font-pixel text-[9px] sm:text-[10px] bg-[#FF5C8A] text-[#0B3D2E] border border-[#0B3D2E] px-2 py-1 font-bold">
                  LOCAL AI // HARNESS
                </span>
                <span className="hidden sm:inline font-mono text-xs text-[#0B3D2E]/80 ml-2">
                  // APPLE SILICON MLX · PLAYWRIGHT · SQLITE FTS5
                </span>
              </div>
              <div className="font-pixel text-xs text-[#0B3D2E] hidden sm:block">
                CLICK PIPELINE TO INSPECT ↓
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center relative z-10 font-mono">
              <div>
                <h3 className="m-0 font-pixel text-2xl sm:text-3xl lg:text-4xl text-[#0B3D2E] leading-tight">
                  HABANERO<span className="bl text-[#FF5C8A]">_</span>
                </h3>
                <p className="mt-3 mb-5 text-sm sm:text-base text-[#0B3D2E]/90 leading-relaxed">
                  Local multimodal AI assistant and verified engineering harness on 16 GB Apple Silicon: dual-speed compute router, deterministic compiler and browser gates, bitemporal SQLite FTS5 memory, local FLUX/Whisper media, Tailscale phone control, and 0 GB VRAM at rest.
                </p>

                {/* Interactive Mode & Telemetry Console */}
                <div className="bg-[#FFF0B3] border-3 border-[#0B3D2E] p-4 sm:p-5 shadow-[6px_6px_0_#0B3D2E] mb-6 font-mono">
                  {/* Top Bar: Selector + Live Run Button */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b-2 border-dashed border-[#0B3D2E]/30 pb-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-pixel text-[10px] text-[#0B3D2E] mr-1">
                        SUBSYSTEM:
                      </span>
                      {[
                        { key: "router", label: "ROUTER + MEMORY" },
                        { key: "verify", label: "VERIFY HARNESS" },
                        { key: "media-remote", label: "MEDIA + REMOTE" },
                      ].map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            setSelectedHabaneroTask(item.key as any);
                            setActiveDagWave(0);
                          }}
                          className={`font-pixel text-[9px] px-2 py-0.5 border cursor-pointer transition-colors ${
                            selectedHabaneroTask === item.key
                              ? "bg-[#0B3D2E] text-[#FFD93B] border-[#0B3D2E] font-bold"
                              : "bg-[#FFF8D6] text-[#0B3D2E] border-[#0B3D2E]/40 hover:bg-[#FFD93B]"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleRunFullPipeline}
                      disabled={isWaveRunning}
                      className="btn font-pixel text-[9px] px-2.5 py-1 bg-[#FF5C8A] text-[#0B3D2E] border-2 border-[#0B3D2E] shadow-[2px_2px_0_#0B3D2E] font-bold hover:scale-105 cursor-pointer disabled:opacity-50"
                    >
                      {isWaveRunning ? "STEPPING..." : "TRACE PIPELINE ▶"}
                    </button>
                  </div>

                  {/* 4-Stage Pipeline Stepper Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3">
                    {activeHabaneroData.waves.map((wave, idx) => {
                      const isActive = activeDagWave === idx;
                      const isPast = activeDagWave > idx;
                      return (
                        <button
                          key={wave.id}
                          type="button"
                          onClick={() => {
                            if (!isWaveRunning) setActiveDagWave(idx);
                          }}
                          className={`px-1.5 py-1 text-center border-2 border-[#0B3D2E] font-mono text-[9px] sm:text-[10px] transition-all cursor-pointer ${
                            isActive
                              ? "bg-[#0B3D2E] text-[#FFD93B] font-bold shadow-[2px_2px_0_#FF5C8A]"
                              : isPast
                              ? "bg-[#A7F3D0] text-[#0B3D2E] font-semibold"
                              : "bg-[#FFF8D6] text-[#0B3D2E]/80 hover:bg-[#FFD93B]"
                          }`}
                        >
                          <div className="font-pixel text-[8px] opacity-75">STEP 0{idx + 1}</div>
                          <div className="font-bold truncate">{wave.badge}</div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Terminal Screen Output with Integrated Telemetry */}
                  <div className="bg-[#041812] border-2 border-[#0B3D2E] p-3 text-xs leading-relaxed overflow-x-auto min-h-[140px] font-mono flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] border-b border-[#0B3D2E] pb-1 text-[#FFD93B]">
                        <span>$ {currentDagWave.command}</span>
                        <span className="text-[#FF5C8A] text-[10px]">
                          {activeHabaneroData.target}
                        </span>
                      </div>
                      <div className="text-[#A7F3D0] text-[11px]">
                        • {currentDagWave.log}
                      </div>
                      <div className="text-[#FFFDF0]/80 text-[11px]">
                        • {currentDagWave.status}
                      </div>
                    </div>

                    {/* Integrated Compact Telemetry Line */}
                    <div className="pt-2 border-t border-[#0B3D2E]/80 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                      <div className="flex items-center gap-2">
                        <span className="text-[#FFD93B] font-bold">VRAM DISCIPLINE:</span>
                        <span className="text-[#A7F3D0]">Active {activeHabaneroData.ramUsage} GB / 16 GB (0 GB Idle)</span>
                      </div>
                      <div className="text-[#34D399] font-bold">
                        ✓ UNDER DEVELOPMENT · APPLE SILICON
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/projects/habanero"
                    style={{ backgroundColor: "#0B3D2E", color: "#FFD93B" }}
                    className="btn inline-flex items-center justify-center px-5 py-3 font-bold font-mono border-4 border-[#0B3D2E] shadow-[6px_6px_0_#FF5C8A] hover:scale-105 w-full sm:w-auto"
                  >
                    READ CASE STUDY →
                  </Link>
                </div>
              </div>

              {/* Graphic Display (desktop split column) */}
              <div className="hidden lg:flex flex-col items-center justify-center">
                <div className="bg-[#041812] border-4 border-[#FF5C8A] p-6 sm:p-8 shadow-[8px_8px_0_#FF5C8A]">
                  <PixelHabanero width={170} height={145} rotate={-3} />
                </div>
                <div className="mt-3 font-pixel text-[10px] text-[#0B3D2E] text-center bg-[#FFD93B] px-3 py-1 border-2 border-[#0B3D2E] font-bold">
                  0 GB VRAM AT REST · APPLE SILICON MLX
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
