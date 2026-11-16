"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { PixelZucchini } from "@/components/PixelZucchini";

interface StageInfo {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  code: string;
  invariant: string;
  failureGuard: string;
}

const zucchiniStages: StageInfo[] = [
  {
    id: "stage-1",
    title: "Samsung Bootloader (Untouched)",
    subtitle: "Stock Bootloader, Partition Table & Recovery Preserved",
    role: "Samsung's bootloader is never written, the partition table is never changed, and Samsung stock recovery remains untouched. Download Mode worked every time after modified boot images and restores worked.",
    code: `Target device:   Samsung Galaxy Tab A 8.0 LTE (SM-T295, Snapdragon 429)\nBootloader:      Samsung stock bootloader (never written)\nPartition table: Unchanged\nStock recovery:  Untouched\nRecovery path:   Download Mode + clean restore worked every time\n                 (deliberate bad-image drill was not run)`,
    invariant: "Samsung's bootloader and stock recovery are never written, and the partition table stays intact.",
    failureGuard: "Download Mode remained reachable after every modified boot image flash."
  },
  {
    id: "stage-2",
    title: "One lk2nd Boot Menu",
    subtitle: "Dual-Boot Selection on a Locked Tablet",
    role: "Both Arch Linux ARM (XFCE) and LineageOS 23.2 (Android 16) boot from one lk2nd menu: Arch via extlinux on a shared partition, and LineageOS from a second image in the same boot partition. Built on Yaron Shahrabani's SM-T290 lk2nd packaging approach.",
    code: `Menu loader:     lk2nd (single boot menu)\nOption 1:        Arch Linux ARM (XFCE) via extlinux on shared partition\nOption 2:        LineageOS 23.2 (Android 16) from second image in boot partition\nUpstream base:   Yaron Shahrabani (github.com/yarons:\n                 gtowifi_lineageos, linux_msm89x7)`,
    invariant: "Both operating systems launch from one lk2nd boot menu with no repartitioning.",
    failureGuard: "A tested negative result confirmed that adding a PMIC ID property did not stop Samsung's bootloader from merging its vendor overlay."
  },
  {
    id: "stage-3",
    title: "One Shared Linux 7.2.8 Kernel",
    subtitle: "Same Kernel Build Across Both Operating Systems",
    role: "Arch Linux ARM and LineageOS 23.2 boot one shared Linux 7.2.8 kernel build, built on Yaron Shahrabani's SM-T290 kernel tree (including the CPU-topology fix and Adreno/Freedreno support) with SM-T295 LTE port integration.",
    code: `Shared kernel:   Linux 7.2.8 (one build for both OSes)\nArch userland:   Arch Linux ARM (XFCE desktop)\nAndroid stack:   LineageOS 23.2 (Android 16)\nGraphics stack:  Hardware OpenGL on Arch via Mesa freedreno (FD505)\nNote:            Audio is not working on this kernel (no sound card)`,
    invariant: "Running one shared Linux 7.2.8 kernel keeps the OS comparison on the same kernel baseline.",
    failureGuard: "Unverified subsystems (cameras, sensors, LTE, suspend, unplugged clean power-off) are called out explicitly."
  },
  {
    id: "stage-4",
    title: "Headline Findings (Single Unit)",
    subtitle: "Approximate Measurements on 2026-11-24 (Details Withheld)",
    role: "Measured on a single SM-T295 unit on 2026-11-24. Arch uses about 12% less idle RAM than LineageOS and reaches its desktop about 30 s sooner (endpoints differ between the two OSes), with working hardware OpenGL on Arch.",
    code: `Idle RAM (approx.):   ~990 MiB on Arch vs ~1130 MiB on LineageOS (~12% lower)\n                      LineageOS also keeps ~190 MiB in compressed swap\nDesktop readiness:    Arch reaches its desktop ~30 s sooner\n                      (endpoints differ between the two OSes)\nHardware OpenGL ES:   Mesa freedreno (FD505), score ~114 at 800x600\nNot measured/tested:  Power draw, battery life, stock One UI, single unit only`,
    invariant: "Approximate headline findings from one device; a longer technical write-up is in preparation.",
    failureGuard: "Audio, cameras, sensors, LTE, suspend, and clean power-off with USB unplugged are not verified."
  }
];

const zucchiniChecklist = [
  "Samsung bootloader untouched, no repartitioning",
  "Stock recovery untouched; Download Mode restores worked",
  "Arch Linux ARM (XFCE) + LineageOS 23.2 from one lk2nd menu",
  "One shared Linux 7.2.8 kernel build for both OSes",
  "SM-T295 (LTE) port built on Y. Shahrabani's SM-T290 work",
  "Hardware OpenGL on Arch (Mesa freedreno, FD505)",
  "Single-unit memory, boot-time, and OpenGL ES measurements",
  "Tested negative result on the PMIC ID hypothesis"
];

const zucchiniProblems = [
  {
    tag: "A",
    title: "pmic-id hypothesis (negative result)",
    summary:
      "I expected that adding a PMIC ID to the lk2nd device tree would stop Samsung's bootloader from merging its vendor overlay. Two boot images identical except for that one property behaved the same: both booted both OSes 3 of 3 times, and the handed-over device tree was consistent with the overlay being merged either way.",
    codeDiff: `Test setup:  Two boot images differing only in the PMIC ID property\nResult:      Both booted Arch and LineageOS 3 of 3 times\nHandover DT: Consistent with Samsung's vendor overlay merged in both cases\nConclusion:  The PMIC ID property is not what makes this dual-boot work.`,
    takeaway: "Testing the assumption directly on hardware overturned the original theory."
  },
  {
    tag: "B",
    title: "dual-booting from one lk2nd menu",
    summary:
      "Booting both Arch Linux ARM (XFCE) and LineageOS 23.2 (Android 16) from a single lk2nd menu without changing the partition table or touching Samsung's bootloader or stock recovery.",
    codeDiff: `Arch path:      extlinux on a shared partition\nLineageOS path: second image in the same boot partition\nKernel:         one shared Linux 7.2.8 build for both OSes\nBase work:      Y. Shahrabani's SM-T290 (gtowifi) lk2nd packaging`,
    takeaway: "Keeping the bootloader, partition table, and stock recovery intact keeps recovery straightforward."
  },
  {
    tag: "C",
    title: "hardware opengl on the arch desktop",
    summary:
      "Getting a hardware-accelerated XFCE desktop running on Arch Linux ARM on top of Yaron Shahrabani's Adreno/Freedreno kernel support. Mesa freedreno reports FD505 and reaches an OpenGL ES benchmark score around 114 at 800x600.",
    codeDiff: `Desktop:        Arch Linux ARM (XFCE)\nOpenGL driver:  Mesa freedreno (reports FD505)\nBenchmark:      OpenGL ES score ~114 at 800x600 (single unit)\nBase work:      Adreno/Freedreno & CPU-topology support by Y. Shahrabani`,
    takeaway: "Hardware OpenGL works on the Arch desktop alongside the shared Linux 7.2.8 kernel."
  },
  {
    tag: "D",
    title: "limits and what is not working yet",
    summary:
      "Being plain about gaps on this single-unit setup: audio does not work on this kernel (no sound card), cameras/sensors/LTE/suspend are not verified, power draw and battery life were not measured, clean power-off with USB unplugged is not yet verified, and there is no stock One UI comparison.",
    codeDiff: `Not working:    Audio on this kernel (no sound card)\nNot verified:   Cameras, sensors, LTE, suspend, unplugged clean power-off\nNot measured:   Power draw, battery life, stock One UI comparison\nScope:          Single SM-T295 unit only (measured 2026-11-24)`,
    takeaway: "Report what is verified on the current kernel and leave unverified items clearly open."
  }
];

export function ZucchiniLinuxCaseStudy() {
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
            <span>DRAFT</span>
            <span>FIG. ZUCCHINI-LNX</span>
          </div>

          {/* Badges */}
          <div
            style={{
              marginTop: "16px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              fontFamily: "'Space Mono', monospace",
              fontSize: "13px",
              fontWeight: "700",
            }}
          >
            <span
              style={{
                background: "#FF5C8A",
                color: "#0B3D2E",
                border: "2px solid #0B3D2E",
                padding: "3px 10px",
              }}
            >
              ACTIVE // HARDWARE
            </span>
            <span style={{ border: "2px solid #0B3D2E", padding: "3px 10px", background: "#FFF8D6", color: "#0B3D2E" }}>
              Qualcomm SDM429
            </span>
            <span style={{ border: "2px solid #0B3D2E", padding: "3px 10px", background: "#FFF8D6", color: "#0B3D2E" }}>
              Arch Linux ARM64
            </span>
            <span style={{ border: "2px solid #0B3D2E", padding: "3px 10px", background: "#FFF8D6", color: "#0B3D2E" }}>
              lk2nd Dual-Boot
            </span>
          </div>
          <div
            style={{
              marginTop: "8px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              fontFamily: "'Space Mono', monospace",
              fontSize: "13px",
              fontWeight: "700",
            }}
          >
            <span style={{ border: "2px solid #0B3D2E", padding: "3px 10px", background: "#FFF8D6", color: "#0B3D2E" }}>
              LineageOS 23.2 (Android 16)
            </span>
            <span style={{ border: "2px solid #0B3D2E", padding: "3px 10px", background: "#FFF8D6", color: "#0B3D2E" }}>
              One 7.2.8 Kernel
            </span>
          </div>

          {/* Title with circled ZUCCHINI and pink swoosh */}
          <div className="my-5 flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="m-0 font-hand font-semibold text-3xl sm:text-5xl md:text-6xl leading-[1.15] text-[#0B3D2E] break-words">
                <span className="inline-block border-3 sm:border-4 border-[#FF5C8A] rounded-full px-3 sm:px-5 -rotate-2">
                  ZUCCHINI-LINUX
                </span>{" "}
                - SM-T295 Dual-Boot
              </h1>
              <svg
                viewBox="0 0 480 20"
                fill="none"
                className="w-full max-w-[480px] h-auto block mt-1"
              >
                <path
                  className="dw"
                  pathLength="1"
                  d="M4 12 C130 4, 280 18, 470 10"
                  stroke="#FF5C8A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Technical Build Log Callout Banner */}
          <div className="my-6 border-3 border-[#0B3D2E] bg-[#FFF8D6] p-4 shadow-[4px_4px_0_#0B3D2E] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[9px] bg-[#FF5C8A] text-[#0B3D2E] border border-[#0B3D2E] px-2 py-0.5 font-bold">
                  TECHNICAL BUILD LOG // NOVEMBER 2026
                </span>
                <span className="font-mono text-xs text-[#0B3D2E]/75 font-semibold">
                  6 MIN READ · SM-T295 DUAL-BOOT NOTES
                </span>
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[#0B3D2E] leading-snug">
                Booting Arch Linux and LineageOS from one menu on a locked Samsung tablet
              </div>
            </div>
            <Link
              href="/blog/sm-t295-linux-bringup"
              style={{ backgroundColor: "#0B3D2E", color: "#FFD93B" }}
              className="btn font-pixel text-xs px-4 py-2.5 border-2 border-[#0B3D2E] shadow-[3px_3px_0_#FF5C8A] hover:scale-105"
            >
              READ BUILD LOG →
            </Link>
          </div>

          {/* 1. the problem */}
          <h2
            style={{
              margin: "24px 0 8px",
              fontFamily: "'Caveat', cursive",
              fontSize: "38px",
              fontWeight: "700",
              color: "#0B3D2E",
            }}
          >
            1. the problem
          </h2>
          <p
            style={{
              margin: "0 0 20px",
              fontFamily: "'Caveat', cursive",
              fontSize: "22px",
              lineHeight: "1.45",
              color: "#0B3D2E",
            }}
          >
            Consumer tablets routinely outlive their vendor updates. On a Samsung Galaxy Tab A 8.0 LTE (SM-T295, Snapdragon 429), this project boots Arch Linux ARM (XFCE) and LineageOS 23.2 (Android 16) from one lk2nd menu running one shared Linux 7.2.8 kernel build, while leaving Samsung&apos;s bootloader, partition table, and stock recovery untouched. <span style={{ background: "#FF5C8A55", padding: "0 4px" }}>Built on Yaron Shahrabani&apos;s SM-T290 (gtowifi) LineageOS 23.2 and Linux 7.2.8 work.</span>
          </p>

          {/* ── 4 BOXES SCHEMATIC CONTAINER WITH INTERACTIVE INSPECTOR ── */}
          <div
            ref={schematicRef}
            style={{
              margin: "20px 0 36px",
              border: "3px solid #0B3D2E",
              background: "#FFF8D6",
              padding: "16px 20px 20px",
              boxShadow: "4px 4px 0 #0B3D2E",
            }}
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
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: "9px",
                    background: "#0B3D2E",
                    color: "#FFD93B",
                    padding: "3px 6px",
                  }}
                >
                  INTERACTIVE PIPELINE
                </span>
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "#0B3D2E",
                  }}
                >
                  Click any box to inspect architecture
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

            {/* SVG Schematic - Slowed deliberate drawing + Interactive Boxes */}
            <div key={replayKey} className={!isIntersecting ? "pipeline-paused" : ""}>
              <svg
                role="img"
                aria-label="Schematic: Untouched Samsung Bootloader to lk2nd Dual-Boot Menu, Shared Linux 7.2.8 Kernel, and Arch Linux + LineageOS 23.2"
                viewBox="0 0 940 230"
                style={{ width: "100%", display: "block" }}
              >
                {/* Subtle internal guideline */}


                {/* ── Box 1: s-boot p16 untouched (x: 24 to 184) ── */}
                <g
                  onClick={() => setSelectedStage(0)}
                  style={{ cursor: "pointer" }}
                  className="transition-transform hover:scale-[1.01]"
                >
                  {selectedStage === 0 && (
                    <rect
                      x="20"
                      y="20"
                      width="168"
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
                    d="M24 24 L184 24 L184 170 L24 170 Z"
                    fill={selectedStage === 0 ? "#FFF0B3" : "none"}
                    stroke={selectedStage === 0 ? "#FF5C8A" : "#0B3D2E"}
                    strokeWidth={selectedStage === 0 ? "3.5" : "2.5"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <text
                    className="fi"
                    x="38"
                    y="64"
                    fontFamily="Caveat, cursive"
                    fontSize="22"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 0 ? "bold" : "normal"}
                    style={{ animationDelay: "0.8s" }}
                  >
                    stock bootloader
                  </text>
                  <text
                    className="fi"
                    x="38"
                    y="94"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "1.0s" }}
                  >
                    never written
                  </text>
                  <text
                    className="fi"
                    x="38"
                    y="126"
                    fontFamily="Caveat, cursive"
                    fontSize="16"
                    fill="#FF5C8A"
                    fontWeight="bold"
                    style={{ animationDelay: "1.2s" }}
                  >
                    download mode intact
                  </text>
                  <text
                    className="fi"
                    x="104"
                    y="198"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="20"
                    fill={selectedStage === 0 ? "#FF5C8A" : "#0B3D2E"}
                    fontWeight="bold"
                    style={{ animationDelay: "1.4s" }}
                  >
                    samsung bootloader
                  </text>
                </g>

                {/* Arrow 1 (draws slowly from Stage 1 to 2) */}
                <path
                  className="dw"
                  pathLength="1"
                  d="M194 96 C214 88 234 104 256 96 M256 96 L246 88 M256 96 L246 104"
                  fill="none"
                  stroke="#FF5C8A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animationDelay: "1.8s" }}
                />

                {/* ── Box 2: lk2nd dual-boot menu (x: 266 to 476) ── */}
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
                    style={{ animationDelay: "2.6s" }}
                  />
                  <text
                    className="fi"
                    x="280"
                    y="62"
                    fontFamily="Caveat, cursive"
                    fontSize="22"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 1 ? "bold" : "normal"}
                    style={{ animationDelay: "3.2s" }}
                  >
                    one lk2nd menu
                  </text>
                  <text
                    className="fi"
                    x="280"
                    y="90"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "3.4s" }}
                  >
                    • Arch via extlinux
                  </text>
                  <text
                    className="fi"
                    x="280"
                    y="118"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "3.6s" }}
                  >
                    • LineageOS image
                  </text>
                  <text
                    className="fi"
                    x="280"
                    y="146"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "3.8s" }}
                  >
                    • no repartitioning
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
                    second-stage loader
                  </text>
                </g>

                {/* Arrow 2 (draws slowly from Stage 2 to 3) */}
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

                {/* ── Box 3: shared 7.2.8 kernel (x: 558 to 768) ── */}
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
                    one 7.2.8 kernel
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
                    shared by both OSes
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
                    Mesa freedreno FD505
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
                    recovery untouched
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
                    linux 7.2.8
                  </text>
                </g>

                {/* Arrow 3 (draws slowly from Stage 3 to 4) */}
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

                {/* ── Box 4: arch userland (x: 838 to 924) ── */}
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
                    y="72"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="20"
                    fill="#0B3D2E"
                    fontWeight={selectedStage === 3 ? "bold" : "normal"}
                    style={{ animationDelay: "7.9s" }}
                  >
                    ARCH
                  </text>
                  <text
                    className="fi"
                    x="881"
                    y="104"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#0B3D2E"
                    style={{ animationDelay: "8.1s" }}
                  >
                    ARM64
                  </text>
                  <text
                    className="fi"
                    x="881"
                    y="136"
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontSize="17"
                    fill="#FF5C8A"
                    fontWeight="bold"
                    style={{ animationDelay: "8.3s" }}
                  >
                    Lineage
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
                    dual-boot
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
                  {zucchiniStages.map((stg, i) => (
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
                  STAGE 0{selectedStage + 1} // {zucchiniStages[selectedStage].title}
                </span>
              </div>

              {/* Stage Description & Live Monospace Code */}
              <div style={{ marginTop: "12px", fontSize: "12px", lineHeight: "1.6" }}>
                <p style={{ margin: "0 0 8px", color: "#FFFDF0" }}>
                  <span style={{ color: "#FF5C8A", fontWeight: "bold" }}>ROLE:</span>{" "}
                  {zucchiniStages[selectedStage].role}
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
                  {zucchiniStages[selectedStage].code}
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
                    {zucchiniStages[selectedStage].invariant}
                  </div>
                  <div>
                    <span style={{ color: "#FF5C8A", fontWeight: "bold" }}>FAILURE GUARD:</span>{" "}
                    {zucchiniStages[selectedStage].failureGuard}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── SECTION 2: WHAT I BUILT ── */}
          <div className="flex flex-wrap items-baseline justify-between mt-8 sm:mt-10 mb-2">
            <h2 className="m-0 font-hand text-3xl sm:text-4xl font-bold text-[#0B3D2E]">
              2. what i built
            </h2>
          </div>
          <p className="m-0 mb-4 font-hand text-lg sm:text-xl text-[#0B3D2E]">
            SM-T295 integration and measurement on Qualcomm SDM429 hardware (built on Y. Shahrabani&apos;s SM-T290 base):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3.5 mb-8">
            {zucchiniChecklist.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 font-hand text-lg sm:text-xl text-[#0B3D2E] py-1"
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
              Click card to view technical summary
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:mb-10">
            {zucchiniProblems.map((prob, i) => {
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
                      {isExpanded ? "▲ HIDE" : "▼ NOTES"}
                    </span>
                  </div>

                  <p className="m-0 mb-2.5 font-hand text-lg sm:text-xl leading-snug text-[#0B3D2E]">
                    {prob.summary}
                  </p>

                  {/* Expandable Engineering Summary Drawer */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t-2 border-dashed border-[#0B3D2E44]">
                      <span className="block font-mono text-[10px] font-bold text-[#0B3D2E] mb-1">
                        KEY FACTS:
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
            {/* Interactive Sticky note */}
            <div
              className="bg-[#FFF8D6] border-3 border-[#FF5C8A] p-3 sm:p-4 max-w-full sm:max-w-[460px] -rotate-1 sm:-rotate-2 shadow-[4px_4px_0_#0B3D2E] sm:shadow-[6px_6px_0_#0B3D2E] hover:rotate-0 hover:scale-[1.01] transition-transform cursor-pointer"
              title="Project attribution and build log notes"
            >
              <p className="m-0 font-hand text-lg sm:text-xl leading-snug text-[#0B3D2E]">
                <strong>HARDWARE BUILD LOG.</strong> Built on Yaron Shahrabani&apos;s SM-T290 (gtowifi) LineageOS 23.2 and Linux 7.2.8 work. A longer technical write-up is in preparation.
              </p>
            </div>

            {/* Metadata Table */}
            <table className="border-collapse font-mono text-[11px] sm:text-xs border-2 border-[#0B3D2E] bg-[#FFF8D6] self-start sm:self-auto w-full sm:w-auto">
              <tbody>
                <tr>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">PROJECT</td>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">
                    ZUCCHINI-LINUX
                  </td>
                </tr>
                <tr>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">DRAWN BY</td>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">
                    BIDYA B. NANDA
                  </td>
                </tr>
                <tr>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">STATUS</td>
                  <td className="border-2 border-[#0B3D2E] p-1.5 sm:p-2 px-2.5 font-bold">
                    ACTIVE // HARDWARE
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

// Re-export for compatibility
export { ZucchiniLinuxCaseStudy as ZucchiniCaseStudy };
