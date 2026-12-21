import type { Metadata } from "next";
import Link from "next/link";
import { PixelBroccoli } from "@/components/PixelBroccoli";
import { PixelZucchini } from "@/components/PixelZucchini";
import { PixelDroneGcs } from "@/components/PixelDroneGcs";
import { PixelHabanero } from "@/components/PixelHabanero";
import { HoshcareLogo } from "@/components/HoshcareIcon";

export const metadata: Metadata = {
  title: "Engineering Projects & Systems Case Studies",
  description:
    "Systems and products built from bare silicon to shipped apps: Broccoli under Vnear Labs on Google Play, Zucchini-Linux ARM64 kernel bring-up, Kestrel Rust UAV GCS, and Habanero local multimodal AI on Apple Silicon.",
  keywords: [
    "Bidya Bhushan Nanda",
    "Vnear Labs",
    "Vnear Lab",
    "Broccoli App",
    "Habanero AI",
    "Zucchini Linux",
    "Kestrel GCS",
    "HOSHCARE",
  ],
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Engineering Projects & Systems Case Studies | Bidya Bhushan Nanda",
    description:
      "Case studies across Vnear Labs (Broccoli on Google Play), ARM64 Linux kernel bring-up, Rust 50 Hz UAV flight control, and Habanero local multimodal AI on Apple Silicon.",
    url: "https://www.bidyabhushan.in/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Bidya Bhushan Nanda (Vnear Labs)",
    description:
      "Broccoli under Vnear Labs, bare-metal ARM64 Linux bring-up, Rust UAV ground station, and Habanero local AI harness.",
  },
};

const projects = [
  {
    slug: "broccoli",
    title: "BROCCOLI",
    badge: "VNEAR LABS // PLAY STORE",
    badgeClass: "bg-[#0B3D2E] text-[#FFD93B] border-3 border-[#0B3D2E]",
    description:
      "Caloric & body composition tracker built under Vnear Labs. Shipped to Google Play worldwide.",
    tags: ["VNEAR LABS", "REACT NATIVE", "SQLITE"],
    cta: "VIEW PRODUCT",
    graphic: <PixelBroccoli width={90} height={90} />,
  },
  {
    slug: "zucchini-linux",
    title: "ZUCCHINI-LINUX",
    badge: "ACTIVE // HARDWARE",
    badgeClass: "bg-[#FF5C8A] text-[#0B3D2E] border-3 border-[#0B3D2E]",
    description:
      "Arch Linux and LineageOS 23.2 booted from one lk2nd menu on one 7.2.8 kernel on Samsung SM-T295, built on Y. Shahrabani's SM-T290 work.",
    tags: ["ARM64", "LK2ND", "ARCH LINUX", "LINEAGEOS 23.2"],
    cta: "READ BRING-UP LOG",
    graphic: <PixelZucchini width={180} height={75} rotate={-6} />,
  },
  {
    slug: "kestrel",
    title: "KESTREL",
    badge: "UNDER DEVELOPMENT",
    badgeClass: "bg-[#FF5C8A] text-[#0B3D2E] border-3 border-[#0B3D2E]",
    description:
      "High-reliability UAV ground station in Rust & Tauri v2. 50 Hz lock-free telemetry, <220 MB RAM, and offline vector maps.",
    tags: ["RUST", "TOKIO", "TAURI V2", "MAVLINK", "WEBRTC"],
    cta: "INSPECT ARCHITECTURE",
    graphic: <PixelDroneGcs width={130} height={72} />,
  },
  {
    slug: "habanero",
    title: "HABANERO",
    badge: "UNDER DEVELOPMENT",
    badgeClass: "bg-[#FF5C8A] text-[#0B3D2E] border-3 border-[#0B3D2E]",
    description:
      "Local multimodal AI assistant & verified engineering harness on 16 GB Apple Silicon: dual-speed router, compiler/browser gates, FTS5 memory, and 0 GB VRAM at rest.",
    tags: ["APPLE MLX", "TYPESCRIPT", "PLAYWRIGHT", "SQLITE FTS5"],
    cta: "INSPECT ARCHITECTURE",
    graphic: (
      <PixelHabanero
        width={80}
        height={80}
        className="border-3 border-[#0B3D2E] shadow-[3px_3px_0_#0B3D2E]"
      />
    ),
  },
  {
    slug: "hoshcare-client",
    title: "HOSHCARE CLIENT (FRONTEND)",
    badge: "ACTIVE // PRE-PILOT",
    badgeClass: "bg-[#0B3D2E] text-[#FFD93B] border-3 border-[#0B3D2E]",
    description:
      "React Native app for medical records: document upload, AI-assisted field extraction, review-before-save. Merged browser prototype & design foundations.",
    tags: ["REACT NATIVE", "GEMINI API", "EXPO"],
    cta: "READ CASE STUDY",
    graphic: <HoshcareLogo width={160} height={39} />,
  },
  {
    slug: "hoshcare-api",
    title: "HOSHCARE API (BACKEND)",
    badge: "MIGRATED // NESTJS",
    badgeClass: "bg-[#FF5C8A] text-[#0B3D2E] border-3 border-[#0B3D2E]",
    description:
      "Node/Express/Prisma backend: auth, uploads, extraction pipeline with retry and record locking. Replaced by a shared NestJS backend.",
    tags: ["NODE", "PRISMA", "POSTGRESQL", "NESTJS"],
    cta: "READ CASE STUDY",
    graphic: <HoshcareLogo width={160} height={39} />,
  },
];

export default function ProjectsPage() {
  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 box-border pb-12 sm:pb-20">
      {/* Header */}
      <div className="relative pt-8 pb-4 sm:pt-16 sm:pb-6">
        {/* Decorative Zigzag */}
        <svg
          aria-hidden="true"
          width="120"
          height="40"
          viewBox="0 0 120 40"
          className="absolute right-[10%] top-14 pointer-events-none hidden sm:block"
        >
          <path
            d="M4 30 L20 8 L36 30 L52 8 L68 30 L84 8 L100 30 L116 8"
            fill="none"
            stroke="#FF5C8A"
            strokeWidth="6"
          />
        </svg>

        {/* Decorative Triangle */}
        <svg
          aria-hidden="true"
          width="56"
          height="56"
          viewBox="0 0 64 64"
          className="absolute right-[2%] top-24 pointer-events-none hidden sm:block"
        >
          <polygon
            points="32,4 60,58 4,58"
            fill="#FFF6C2"
            stroke="#0B3D2E"
            strokeWidth="5"
          />
        </svg>

        <h1 className="gl m-0 font-pixel text-xl sm:text-2xl md:text-3xl leading-snug bg-[#FFF6C2] border-4 border-[#0B3D2E] px-4 py-3 shadow-[6px_6px_0_#0B3D2E] inline-block text-[#0B3D2E]">
          PROJECTS
        </h1>
        <p className="mt-4 sm:mt-6 mb-0 text-sm sm:text-lg max-w-[620px] border-l-6 sm:border-l-8 border-[#0B3D2E] pl-3.5 sm:pl-4 text-[#0B3D2E] font-medium leading-relaxed font-mono">
          Things I’ve built, shipped and sometimes replaced. Each one has a case
          study.
        </p>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-9 pt-6 sm:pt-10">
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="card flex flex-col justify-between border-3 sm:border-4 border-[#0B3D2E] bg-[#FFF6C2] shadow-[5px_5px_0_#0B3D2E] sm:shadow-[10px_10px_0_#0B3D2E] p-4 sm:p-7 relative"
            style={{ backgroundColor: "#FFF6C2", opacity: 1 }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span
                  className={`font-pixel text-[10px] px-2.5 py-1.5 inline-block ${project.badgeClass}`}
                >
                  {project.badge}
                </span>
                {project.graphic && (
                  <div className="hidden sm:block shrink-0 -my-3">{project.graphic}</div>
                )}
              </div>

              <h2 className="font-pixel text-xl leading-snug my-3 text-[#0B3D2E]">
                {project.title}
              </h2>

              <p className="m-0 mb-4 font-mono text-sm leading-relaxed text-[#0B3D2E]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-pixel text-[10px] bg-[#FFF6C2] text-[#0B3D2E] px-2 py-1 border-3 border-[#0B3D2E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="font-bold border-t-3 border-dashed border-[#0B3D2E] pt-3 text-sm flex items-center justify-between text-[#0B3D2E]">
              <span>{project.cta}</span>
              <span className="font-pixel text-xs">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
