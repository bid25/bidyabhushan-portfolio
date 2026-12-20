import Link from "next/link";
import { LazyProfileCard } from "@/components/LazyComponents";
import { InteractiveName } from "@/components/InteractiveName";
import { StackMarquee } from "@/components/StackMarquee";
import { FeaturedProjectsInteractive } from "@/components/FeaturedProjectsInteractive";
import { TrajectoryTimeline } from "@/components/TrajectoryTimeline";
import { LensTeaser } from "@/components/LensTeaser";

const rootStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.bidyabhushan.in/#person",
      name: "Bidya Bhushan Nanda",
      alternateName: [
        "Bidya Bhushan Nanda",
        "bid25",
        "unfocused.nerd",
        "bid_notfound",
      ],
      url: "https://www.bidyabhushan.in",
      image: "https://www.bidyabhushan.in/opengraph-image.jpg",
      jobTitle: [
        "Founder, Vnear Labs",
        "Software, BSP & AI Systems Engineer",
        "Director & Cinematographer",
      ],
      description:
        "Founder of Vnear Labs and engineer building across full-stack software, ARM64 Linux kernel bring-up, UAV flight systems, and local AI tooling on Apple Silicon. Shipped Broccoli on Google Play under Vnear Labs, worked on HOSHCARE at AB Connectz, and built Kestrel GCS, Zucchini-Linux (SM-T295), and Habanero.",
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Maharaja Agrasen Institute of Technology",
      },
      knowsAbout: [
        "Board Support Package (BSP)",
        "ARM64 Linux Kernel",
        "Qualcomm Snapdragon 429",
        "lk2nd Bootloader",
        "Rust",
        "Tokio",
        "MAVLink v2",
        "PX4 Autopilot",
        "ArduPilot",
        "UAV Ground Control Station",
        "React Native",
        "Expo SDK",
        "TypeScript",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "SQLite FTS5",
        "Apple Silicon MLX",
        "Local LLMs",
        "Playwright Verification",
      ],
      worksFor: {
        "@id": "https://www.bidyabhushan.in/#vnear-labs",
      },
      sameAs: [
        "https://github.com/bid25",
        "https://linkedin.com/in/bidya-bhushan-nanda",
        "https://www.instagram.com/unfocused.nerd/",
        "https://www.instagram.com/bid_notfound/",
        "https://play.google.com/store/apps/details?id=com.bidyabhushan.mobile",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://www.bidyabhushan.in/#vnear-labs",
      name: "Vnear Labs",
      alternateName: ["Vnear Lab", "VnearLabs", "Vnear"],
      foundingDate: "2026-11-29",
      founder: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      url: "https://www.bidyabhushan.in",
      description:
        "Independent product and engineering venture founded by Bidya Bhushan Nanda on November 29, 2026, building and shipping Broccoli on Google Play and applied software systems.",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.bidyabhushan.in/#website",
      url: "https://www.bidyabhushan.in",
      name: "Bidya Bhushan Nanda | Vnear Labs & Systems Portfolio",
      description:
        "Founder of Vnear Labs. Portfolio covering Broccoli on Google Play, HOSHCARE, Zucchini-Linux on SM-T295, Kestrel UAV Ground Control Station, and Habanero on Apple Silicon.",
      publisher: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.bidyabhushan.in/#broccoli",
      name: "Broccoli",
      operatingSystem: "Android",
      applicationCategory: "HealthApplication",
      description:
        "Precision caloric and body composition tracker for Android. Shows the margin of error on every calorie, learns what your body really burns, and works with no signal.",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        ratingCount: "20",
        bestRating: "5",
        worstRating: "1",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      creator: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      publisher: {
        "@id": "https://www.bidyabhushan.in/#vnear-labs",
      },
      installUrl:
        "https://play.google.com/store/apps/details?id=com.bidyabhushan.mobile&pcampaignid=web_share",
      url: "https://www.bidyabhushan.in/broccoli",
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://www.bidyabhushan.in/#zucchini-linux",
      name: "Zucchini Linux",
      description:
        "Arch Linux ARM and LineageOS 23.2 dual-boot on one 7.2.8 kernel via lk2nd on Qualcomm Snapdragon 429 (Samsung Galaxy Tab A 8.0 SM-T295), built on Y. Shahrabani's SM-T290 mainline work.",
      programmingLanguage: "C",
      operatingSystem: "Linux",
      author: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      url: "https://www.bidyabhushan.in/projects/zucchini-linux",
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://www.bidyabhushan.in/#kestrel",
      name: "Kestrel Ground Control Station",
      description:
        "High-reliability UAV ground control station in Rust and Tauri v2. 50 Hz lock-free telemetry, MAVLink v2 ingestion, and offline PMTiles vector maps.",
      programmingLanguage: "Rust",
      author: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      url: "https://www.bidyabhushan.in/projects/kestrel",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.bidyabhushan.in/#habanero",
      name: "Habanero",
      description:
        "Local multimodal AI assistant and verified engineering harness on 16 GB Apple Silicon with dual-speed compute routing, deterministic compiler/browser gates, bitemporal SQLite FTS5 memory, local FLUX/Whisper media, Tailscale HTTPS remote control, and 0 GB VRAM at rest.",
      operatingSystem: "macOS",
      applicationCategory: "DeveloperApplication",
      author: {
        "@id": "https://www.bidyabhushan.in/#person",
      },
      url: "https://www.bidyabhushan.in/projects/habanero",
    },
  ],
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rootStructuredData) }}
      />
      {/* ── HERO CONTAINER ──────────────────────────────── */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 box-border">
        <section className="relative grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-center pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-14">
          {/* Decorative Zigzag */}
          <svg
            aria-hidden="true"
            width="104"
            height="32"
            viewBox="0 0 120 40"
            className="absolute left-[38%] top-2 sm:top-3 pointer-events-none hidden sm:block"
          >
            <path
              d="M4 30 L20 8 L36 30 L52 8 L68 30 L84 8 L100 30 L116 8"
              fill="none"
              stroke="#FF5C8A"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Left Column: Hero Copy (order-2 on mobile so Profile Card sits on top) */}
          <div className="flex flex-col items-start z-10 order-2 lg:order-1">
            <h1 className="m-0">
              <InteractiveName />
            </h1>

            {/* ── DESKTOP / PC PARAGRAPH (md:block hidden) ────────── */}
            <p className="hidden md:block mt-6 mb-8 text-base lg:text-lg max-w-[640px] border-l-8 border-[#0B3D2E] pl-4 font-mono text-[#0B3D2E] font-medium leading-relaxed">
              Founder of Vnear Labs and engineer with an electronics<br />
              foundation (MAIT &apos;29), working across full-stack<br />
              software, ARM64 Linux bring-up, and local AI systems.<br />
              Building Broccoli (on Google Play under Vnear Labs),<br />
              HOSHCARE at AB Connectz, Kestrel GCS, Zucchini-Linux<br />
              (SM-T295), and Habanero on Apple Silicon.
            </p>

            {/* ── MOBILE PARAGRAPH (block md:hidden) ────────────────── */}
            <p className="block md:hidden mt-5 mb-6 text-sm font-mono text-[#0B3D2E] font-medium border-l-4 border-[#0B3D2E] pl-3.5 leading-[1.6] tracking-[-0.015em] w-full text-justify [text-justify:inter-word]">
              Founder of Vnear Labs and engineer with an electronics foundation{" "}
              <span className="inline-block">(MAIT&nbsp;&apos;29),</span> working across full-stack software, ARM64 Linux bring-up, and local AI systems. Building Broccoli (live on Google Play under Vnear Labs), working on HOSHCARE at AB Connectz, and engineering Kestrel GCS, Zucchini-Linux <span className="inline-block">(SM-T295),</span> and Habanero on Apple Silicon.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 w-full">
              <Link
                href="/projects"
                style={{ backgroundColor: "#0B3D2E", color: "#FFD93B" }}
                className="btn inline-flex items-center justify-center min-h-[48px] px-6 py-3 font-bold font-mono border-4 border-[#0B3D2E] shadow-[5px_5px_0_#FF5C8A] sm:shadow-[6px_6px_0_#FF5C8A] w-full sm:w-auto text-center"
              >
                VIEW PROJECTS →
              </Link>
              <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:w-auto sm:gap-3.5">
                <Link
                  href="/contact"
                  style={{ backgroundColor: "#FFF6C2", color: "#0B3D2E" }}
                  className="btn inline-flex items-center justify-center min-h-[48px] px-3 sm:px-6 py-3 font-bold font-mono border-4 border-[#0B3D2E] shadow-[5px_5px_0_#0B3D2E] sm:shadow-[6px_6px_0_#0B3D2E] text-center text-xs sm:text-base"
                >
                  GET IN TOUCH
                </Link>
                <a
                  href="/resumes/Bidya_Bhushan_Nanda_Comprehensive_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "transparent", color: "#0B3D2E" }}
                  className="btn inline-flex items-center justify-center min-h-[48px] px-3 sm:px-5 py-3 font-bold font-mono border-4 border-[#FF5C8A] shadow-[5px_5px_0_#0B3D2E] sm:shadow-[6px_6px_0_#0B3D2E] text-center text-xs sm:text-base hover:bg-[#FFF6C2] transition-colors"
                >
                  RESUME.PDF
                </a>
              </div>
            </div>

            {/* Subtle 1-page ATS role tracks for specialized recruiters */}
            <div className="mt-3.5 sm:mt-3 w-full font-mono text-[11px] text-[#0B3D2E]/80 flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2">
              <span className="text-[10px] sm:text-[11px] uppercase sm:normal-case tracking-wider sm:tracking-normal text-[#0B3D2E]/70 sm:text-[#0B3D2E]/80">
                1-page role tracks:
              </span>
              <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                <a
                  href="/resumes/Bidya_Bhushan_Nanda_BSP_Embedded_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#FF5C8A] font-bold py-0.5 sm:py-0"
                >
                  BSP &amp; Embedded (1P)
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="/resumes/Bidya_Bhushan_Nanda_FullStack_AI_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#FF5C8A] font-bold py-0.5 sm:py-0"
                >
                  Full-Stack &amp; AI (1P)
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Window with Profile Card (order-1 on mobile to sit on top) */}
          <div className="relative w-full max-w-[288px] sm:max-w-[400px] lg:max-w-[480px] mx-auto lg:ml-auto mt-0 order-1 lg:order-2">
            {/* Window Container */}
            <div className="border-4 border-[#0B3D2E] bg-[#0B3D2E] shadow-[8px_8px_0_#0B3D2E] sm:shadow-[12px_12px_0_#0B3D2E] relative z-10 overflow-hidden">
              {/* Header Bar */}
              <div className="flex justify-between items-center bg-[#0B3D2E] text-[#FFD93B] px-3 sm:px-3.5 py-1.5 sm:py-2 font-pixel text-[9px] sm:text-[10px] border-b-4 border-[#0B3D2E]">
                <span>PLAYER_01.EXE</span>
                <span>[ _ ][ X ]</span>
              </div>

              {/* Window Body with Profile Card - Edge to Edge */}
              <div className="w-full aspect-square relative overflow-hidden bg-[#07241A]">
                <LazyProfileCard
                  name="Bidya Bhushan Nanda"
                  showDetails={false}
                  handle="bidyabhushannanda"
                  status="Founder @ Vnear Labs"
                  contactText="Get in Touch"
                  avatarUrl="/avatar.webp"
                  iconUrl="/code-pattern.svg"
                  showUserInfo={true}
                  enableTilt={true}
                  enableMobileTilt={false}
                  behindGlowEnabled={false}
                  innerGradient="linear-gradient(145deg, rgba(11, 61, 46, 0.35) 0%, rgba(7, 36, 26, 0.95) 100%)"
                />
              </div>
            </div>

            {/* Floating Triangle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="w-11 h-11 sm:w-16 sm:h-16 absolute -left-5 -bottom-4 sm:-left-7 sm:-bottom-6 pointer-events-none z-20"
            >
              <polygon
                points="32,4 60,58 4,58"
                fill="#FFF6C2"
                stroke="#0B3D2E"
                strokeWidth="5"
              />
            </svg>
          </div>
        </section>
      </div>

      {/* ── STACK STRIP ─────────────────────────────────── */}
      <StackMarquee />

      {/* ── FEATURED PROJECTS (INTERACTIVE CONSOLE) ────────── */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 box-border">
        <FeaturedProjectsInteractive />

        {/* ── TRAJECTORY SECTION ──────────────────────────── */}
        <section className="pt-8 sm:pt-10 pb-12 sm:pb-16">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 mb-6 sm:mb-8">
            <h2 className="m-0 font-pixel text-lg sm:text-2xl bg-[#0B3D2E] text-[#FFD93B] px-3.5 sm:px-4 py-2.5 sm:py-3 shadow-[4px_4px_0_#FF5C8A] sm:shadow-[6px_6px_0_#FF5C8A]">
              TRAJECTORY
            </h2>
            <span className="font-pixel text-[9px] sm:text-[10px] border-2 sm:border-3 border-[#0B3D2E] bg-[#FFF6C2] px-2 sm:px-2.5 py-1.5 sm:py-2 text-[#0B3D2E]">
              SIGNAL PATH
            </span>
            <span className="font-hand text-xl sm:text-3xl -rotate-2 text-[#0B3D2E]">
              interactive sketch box · drag &amp; zoom to explore →
            </span>
          </div>

          <div className="relative">
            {/* Corner Decorative Zigzag */}
            <svg
              aria-hidden="true"
              width="90"
              height="34"
              viewBox="0 0 120 40"
              className="absolute right-6 -top-6 pointer-events-none z-10"
            >
              <path
                d="M4 30 L20 8 L36 30 L52 8 L68 30 L84 8 L100 30 L116 8"
                fill="none"
                stroke="#FF5C8A"
                strokeWidth="6"
              />
            </svg>

            {/* Trajectory Interactive Sketch Box */}
            <TrajectoryTimeline />
          </div>
        </section>

        {/* ── LENS SECTION (CODE TO CAMERA) ──────────────── */}
        <LensTeaser />
      </div>
    </div>
  );
}
