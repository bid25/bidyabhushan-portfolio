import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Bidya Bhushan Nanda | Founder of Vnear Labs & Systems Engineer",
  description:
    "Founder of Vnear Labs (commenced Nov 29, 2026) and engineer with electronics roots (MAIT '29). Building across full-stack products, ARM64 Linux bring-up, UAV flight control, and local AI systems.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Bidya Bhushan Nanda | Founder of Vnear Labs & Systems Engineer",
    description:
      "Founder of Vnear Labs building from bare silicon to production products: Broccoli, HOSHCARE, Zucchini-Linux, Kestrel GCS, and Habanero on Apple Silicon.",
    url: "https://www.bidyabhushan.in/about",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Bidya Bhushan Nanda | Vnear Labs",
    description:
      "Founder of Vnear Labs. Electronics foundation (MAIT '29), full-stack products, ARM64 Linux bring-up, local AI, and visual craft.",
  },
};

const skillsRow1 = [
  "Vnear Labs",
  "React Native",
  "TypeScript",
  "Node.js",
  "NestJS",
  "ARM64 Linux Kernel",
  "lk2nd / Linux Bring-Up",
  "Rust / Tauri v2",
  "PostgreSQL",
];

const skillsRow2 = [
  "SQLite FTS5",
  "Apple Silicon MLX",
  "Playwright",
  "Prisma",
  "Redis",
  "Expo / EAS",
  "Embedded C++",
  "Python",
  "Docker",
];

const allSkills = [...skillsRow1, ...skillsRow2];

export default function AboutPage() {
  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 box-border pb-12 sm:pb-20">
      {/* Header */}
      <div className="relative pt-8 pb-4 sm:pt-16 sm:pb-6">
        {/* Dot pattern SVG */}
        <svg
          aria-hidden="true"
          width="80"
          height="80"
          viewBox="0 0 80 80"
          className="absolute right-[6%] top-10 pointer-events-none hidden sm:block"
        >
          <g fill="#0B3D2E">
            <circle cx="10" cy="10" r="6" />
            <circle cx="40" cy="10" r="6" />
            <circle cx="70" cy="10" r="6" />
            <circle cx="10" cy="40" r="6" />
            <circle cx="40" cy="40" r="6" />
            <circle cx="70" cy="40" r="6" />
          </g>
        </svg>

        {/* Triangle SVG */}
        <svg
          aria-hidden="true"
          width="56"
          height="56"
          viewBox="0 0 64 64"
          className="absolute right-[16%] top-24 pointer-events-none hidden sm:block"
        >
          <polygon
            points="32,4 60,58 4,58"
            fill="#FFF6C2"
            stroke="#0B3D2E"
            strokeWidth="5"
          />
        </svg>

        <h1 className="gl m-0 font-pixel text-2xl sm:text-3xl leading-snug bg-[#FFF6C2] border-4 border-[#0B3D2E] px-4 py-3 shadow-[6px_6px_0_#0B3D2E] inline-block text-[#0B3D2E]">
          ABOUT
        </h1>
        <p className="mt-4 sm:mt-6 mb-0 text-sm sm:text-lg max-w-[620px] border-l-6 sm:border-l-8 border-[#0B3D2E] pl-3.5 sm:pl-4 text-[#0B3D2E] font-medium leading-relaxed font-mono">
          Electronics roots, software habits. I like the whole path from sensor
          to screen.
        </p>
      </div>

      {/* Main Grid: Portrait on Left, Story on Right */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr] gap-6 md:gap-10 pt-5 sm:pt-10 items-start">
        {/* Left Column: Portrait Card & Annotation */}
        <div className="flex flex-col gap-3.5 sm:gap-4">
          <div className="pop border-3 sm:border-4 border-[#0B3D2E] bg-[#FFF6C2] shadow-[5px_5px_0_#0B3D2E] sm:shadow-[10px_10px_0_#0B3D2E] p-3.5 sm:p-5 relative">
            <div className="border-3 sm:border-4 border-dashed border-[#0B3D2E] h-[230px] sm:h-[360px] relative overflow-hidden flex items-center justify-center bg-[#FFF0B3]">
              <Image
                src="/images/about-wallpaper.png"
                alt="Bidya Bhushan Nanda"
                fill
                className="object-cover object-center transition-all duration-300"
                sizes="(max-width: 768px) 100vw, 480px"
                priority
              />
            </div>
            <div className="absolute -right-2 -top-6 bg-[#FF5C8A] border-3 border-[#0B3D2E] px-3.5 py-0.5 font-hand text-2xl rotate-6 text-[#0B3D2E] shadow-[2px_2px_0_#0B3D2E]">
              that’s me!
            </div>
          </div>

          {/* Handwritten Annotation with Curving Arrow - under portrait card */}
          <div className="flex items-center gap-2.5 sm:gap-3 pt-1 pl-1 sm:pl-2">
            <svg
              aria-hidden="true"
              width="90"
              height="50"
              viewBox="0 0 110 60"
              style={{ transform: "scaleY(-1)" }}
              className="shrink-0 sm:w-[100px] sm:h-[55px]"
            >
              <path
                d="M4 8 C30 58, 70 58, 100 22 M100 22 L84 24 M100 22 L96 38"
                fill="none"
                stroke="#0B3D2E"
                strokeWidth="3"
                strokeDasharray="7 5"
              />
            </svg>
            <span className="font-hand text-xl sm:text-2xl lg:text-3xl -rotate-2 text-[#0B3D2E] leading-tight">
              hardware to cloud, it’s all signals
            </span>
          </div>
        </div>

        {/* Right Column: Narrative */}
        <div className="flex flex-col gap-5 font-mono text-[#0B3D2E]">
          {/* Animated Ticker Bar */}
          <div className="font-pixel text-xs sm:text-sm bg-[#0B3D2E] text-[#FFD93B] px-3.5 sm:px-4 py-2.5 sm:py-3 border-4 border-[#0B3D2E] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[6px_6px_0_#FF5C8A] flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center h-[1.7em] leading-none">I BUILD</span>
            <span className="inline-flex h-[1.7em] overflow-hidden text-[#FF5C8A] font-bold">
              <span className="rt">
                <span className="h-[1.7em] flex items-center leading-none">PRODUCTS</span>
                <span className="h-[1.7em] flex items-center leading-none">LOCAL AI</span>
                <span className="h-[1.7em] flex items-center leading-none">BACKENDS</span>
                <span className="h-[1.7em] flex items-center leading-none">KERNELS</span>
              </span>
            </span>
          </div>

          {/* 3 Narrative Paragraphs - Consistent Font, Size, Weight, and Leading */}
          <div className="flex flex-col gap-3.5 sm:gap-5">
            <p className="m-0 font-mono text-sm sm:text-lg font-medium leading-relaxed text-[#0B3D2E]">
              I founded Vnear Labs on November 29, 2026 to turn technical ideas
              into shipped products, starting with Broccoli on Google Play. With
              an electronics background at MAIT, Delhi (class of 2029), my work
              moves comfortably between bare hardware and production software.
            </p>

            <p className="m-0 font-mono text-sm sm:text-lg font-medium leading-relaxed text-[#0B3D2E]">
              Across projects I work across four tracks: full-stack mobile and
              backend systems (Broccoli, HOSHCARE), ARM64 Linux kernel bring-up
              (Zucchini-Linux on SM-T295), low-latency Rust UAV flight software
              (Kestrel GCS), and verified local multimodal AI tooling on Apple
              Silicon (Habanero).
            </p>

            <p className="m-0 font-mono text-sm sm:text-lg font-medium leading-relaxed text-[#0B3D2E]">
              Outside engineering, I spend time behind a camera shooting live
              concert stages, street documentary, and 35mm film, keeping my
              photography and directing work in its own world on Lens.
            </p>
          </div>
        </div>
      </div>

      {/* Full-width Skills Section - 2 lines evenly spread on desktop, structured grid on mobile */}
      <div className="w-full pt-5 sm:pt-4">
        <div className="font-pixel text-[11px] sm:text-xs text-[#0B3D2E] mb-2.5 flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 bg-[#0B3D2E]" />
          <span>TECH STACK &amp; TOOLBOX</span>
        </div>

        {/* Mobile & Tablet: Balanced 2-column grid (3-col on sm) with uniform box widths */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2.5 w-full lg:hidden">
          {allSkills.map((skill) => (
            <span
              key={skill}
              className="ch border-2 sm:border-3 border-[#0B3D2E] bg-[#FFF6C2] px-1.5 sm:px-2 py-1.5 sm:py-2 font-bold text-[11px] sm:text-xs shadow-[2px_2px_0_#0B3D2E] whitespace-nowrap text-center flex items-center justify-center hover:bg-[#FFD93B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Desktop: 2 rows of 9 flex items evenly filling the container */}
        <div className="hidden lg:flex flex-col gap-2.5 sm:gap-3.5 w-full">
          {/* Line 1 */}
          <div className="flex flex-nowrap justify-between items-center gap-2 sm:gap-3 w-full">
            {skillsRow1.map((skill) => (
              <span
                key={skill}
                className="ch border-3 border-[#0B3D2E] bg-[#FFF6C2] px-2.5 sm:px-3.5 py-1.5 sm:py-2 font-bold text-[11px] sm:text-xs md:text-sm shadow-[2px_2px_0_#0B3D2E] sm:shadow-[3px_3px_0_#0B3D2E] whitespace-nowrap text-center flex-1 min-w-fit hover:bg-[#FFD93B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Line 2 */}
          <div className="flex flex-nowrap justify-between items-center gap-2 sm:gap-3 w-full">
            {skillsRow2.map((skill) => (
              <span
                key={skill}
                className="ch border-3 border-[#0B3D2E] bg-[#FFF6C2] px-2.5 sm:px-3.5 py-1.5 sm:py-2 font-bold text-[11px] sm:text-xs md:text-sm shadow-[2px_2px_0_#0B3D2E] sm:shadow-[3px_3px_0_#0B3D2E] whitespace-nowrap text-center flex-1 min-w-fit hover:bg-[#FFD93B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Row: LET'S TALK Section */}
      <div className="pt-6 sm:pt-8 flex items-center justify-start">
        <Link
          href="/contact"
          style={{ backgroundColor: "#0B3D2E", color: "#FFD93B" }}
          className="btn w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 font-bold font-mono text-base border-4 border-[#0B3D2E] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[6px_6px_0_#FF5C8A] hover:translate-x-0.5 hover:translate-y-0.5 transition-transform text-center"
        >
          LET'S TALK →
        </Link>
      </div>
    </div>
  );
}
