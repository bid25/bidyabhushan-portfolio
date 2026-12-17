import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog, Build Logs & Writing",
  description:
    "Technical build logs, systems notes, and essays by Bidya Bhushan Nanda on Linux hardware integration and software engineering economics.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Technical Writing | Bidya Bhushan Nanda",
    description:
      "Hardware build logs on ARM64 Linux dual-booting and essays on software engineering economics.",
    url: "https://www.bidyabhushan.in/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Build Logs | Bidya Bhushan Nanda",
    description:
      "Technical build logs, ARM64 Linux notes, and engineering essays.",
  },
};

const posts = [
  {
    slug: "augmentation-not-obsolescence",
    dossier: "DOSSIER 01 // WORKING PAPER",
    date: "JUL 2026",
    title: "AUGMENTATION, NOT OBSOLESCENCE",
    subtitle:
      "AI, the Jevons Paradox, and the Bifurcation of the Engineering Labour Market",
    description:
      "AI will not make engineers obsolete, but it removes the rung of the ladder they used to climb. A synthesis of labour-market data, capability benchmarks, and production economics.",
    readingTime: "24 MIN READ",
    handwrittenNote: "flagship essay - start here!",
    topics: ["AI", "LABOUR MARKETS", "SOFTWARE ENGINEERING"],
    status: "WORKING PAPER",
    statusBg: "#FF5C8A",
    ctaLabel: "OPEN DOSSIER",
    isComingSoon: false,
  },
  {
    slug: "sm-t295-linux-bringup",
    dossier: "POST 02 // BUILD LOG",
    date: "NOV 2026",
    title: "BOOTING ARCH LINUX & LINEAGEOS FROM ONE MENU",
    subtitle:
      "A build log from running two operating systems on one shared Linux 7.2.8 kernel on a locked Samsung Galaxy Tab A 8.0 LTE",
    description:
      "Build log: Arch Linux ARM (XFCE) and LineageOS 23.2 booting from one lk2nd menu on a shared Linux 7.2.8 kernel on a Samsung SM-T295, built on Y. Shahrabani's SM-T290 work.",
    readingTime: "6 MIN READ",
    handwrittenNote: "build log: two OSes, one menu!",
    topics: ["LINUX 7.2.8", "SNAPDRAGON 429", "LK2ND", "DUAL BOOT"],
    status: "BUILD LOG",
    statusBg: "#FF5C8A",
    ctaLabel: "READ POST",
    isComingSoon: false,
  },
  {
    slug: "hoshcare-bringup-notes",
    dossier: "POST 03 // FIELD LOG",
    date: "JUN 2026",
    title: "BUILDING OFFLINE-FIRST MEDICAL OCR",
    subtitle:
      "WinterCG FormData bugs, SQLite cache invalidation, and immutable health records",
    description:
      "Lessons learned building HOSHCARE: handling unstructured prescription documents, structured output extraction with Gemini, and row-level data isolation.",
    readingTime: "12 MIN READ",
    handwrittenNote: "remedying silent Expo bugs",
    topics: ["REACT NATIVE", "GEMINI API", "EXPO", "SQLITE CACHE"],
    status: "UPCOMING DRAFT",
    statusBg: "#FFD93B",
    ctaLabel: "UPCOMING DRAFT",
    isComingSoon: true,
  },
];

export default function BlogPage() {
  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 box-border pb-20">
      {/* Header */}
      <div className="relative pt-16 pb-6">
        {/* Decorative Zigzag */}
        <svg
          aria-hidden="true"
          width="120"
          height="40"
          viewBox="0 0 120 40"
          className="absolute right-[8%] top-14 pointer-events-none hidden sm:block"
        >
          <path
            d="M4 30 L20 8 L36 30 L52 8 L68 30 L84 8 L100 30 L116 8"
            fill="none"
            stroke="#FF5C8A"
            strokeWidth="6"
          />
        </svg>

        <h1 className="gl m-0 font-pixel text-xl sm:text-2xl md:text-3xl leading-snug bg-[#FFF6C2] border-4 border-[#0B3D2E] px-4 py-3 shadow-[6px_6px_0_#0B3D2E] inline-block text-[#0B3D2E]">
          RESEARCH &amp; BLOG DOSSIERS
        </h1>
        <p className="mt-4 sm:mt-6 mb-0 text-sm sm:text-lg max-w-[640px] border-l-6 sm:border-l-8 border-[#0B3D2E] pl-3.5 sm:pl-4 text-[#0B3D2E] font-medium leading-relaxed font-mono">
          Working papers, system postmortems, and technical field notes. Empirical data on engineering economics and software craft.
        </p>
      </div>

      {/* Grid of Dossier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 pt-6 sm:pt-10 items-stretch">
        {posts.map((post, index) => {
          const cardInner = (
            <div className="flex flex-col justify-between h-full w-full">
              {/* Dossier Tab Header */}
              <div>
                <div className="mb-3 border-b-2 border-dashed border-[#0B3D2E]/40 pb-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel text-[9px] text-[#0B3D2E]/80 font-bold">
                      {post.dossier.split(" // ")[0]} //
                    </span>
                    <span
                      className="font-pixel text-[9px] px-2 py-0.5 border-2 border-[#0B3D2E] font-bold shrink-0 whitespace-nowrap"
                      style={{ background: post.statusBg, color: "#0B3D2E" }}
                    >
                      {post.status}
                    </span>
                  </div>
                  <div className="font-pixel text-[9px] text-[#0B3D2E]/80 font-bold mt-1">
                    {post.dossier.split(" // ")[1]}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs">
                  <span className="font-bold bg-[#0B3D2E] text-[#FFD93B] px-2 py-0.5">
                    {post.date}
                  </span>
                  <span className="text-[#0B3D2E]/70 font-bold">
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="font-pixel text-sm sm:text-base leading-snug my-2 sm:my-3 text-[#0B3D2E] sm:min-h-[48px] flex items-center">
                  {post.title}
                </h2>

                <p className="m-0 mb-3 sm:mb-4 font-mono text-xs sm:text-sm leading-relaxed text-[#0B3D2E]/90 sm:min-h-[92px]">
                  {post.description}
                </p>

                {/* Handwritten margin note */}
                <div className="mb-3 sm:mb-4 font-hand text-lg sm:text-xl text-[#FF5C8A] -rotate-1 font-bold sm:min-h-[30px] flex items-center">
                  ✎ {post.handwrittenNote}
                </div>

                {/* Topics */}
                <div className="flex flex-wrap gap-1.5 mb-3 sm:mb-4 sm:min-h-[56px] content-start">
                  {post.topics.map((t) => (
                    <span
                      key={t}
                      className="font-pixel text-[9px] bg-[#FFF8D6] text-[#0B3D2E] px-1.5 py-0.5 border border-[#0B3D2E]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action footer */}
              <div className="font-bold border-t-3 border-dashed border-[#0B3D2E] pt-3 text-sm flex items-center justify-between text-[#0B3D2E] mt-auto">
                <span className="font-pixel text-[10px]">
                  {post.isComingSoon ? "UPCOMING DRAFT" : post.ctaLabel}
                </span>
                {post.isComingSoon ? (
                  <span className="font-pixel text-[8px] px-1.5 py-0.5 bg-[#FFD93B] border border-[#0B3D2E] text-[#0B3D2E]">
                    QUEUED
                  </span>
                ) : (
                  <span className="font-pixel text-xs">→</span>
                )}
              </div>
            </div>
          );

          if (post.isComingSoon) {
            return (
              <div
                key={post.slug}
                className="card pop flex flex-col justify-between h-full border-3 sm:border-4 border-[#0B3D2E] bg-[#FFFDF0] shadow-[6px_6px_0_#0B3D2E] sm:shadow-[10px_10px_0_#0B3D2E] p-4 sm:p-6 relative"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {cardInner}
              </div>
            );
          }

          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card pop flex flex-col justify-between h-full border-3 sm:border-4 border-[#0B3D2E] bg-[#FFFDF0] shadow-[6px_6px_0_#0B3D2E] sm:shadow-[10px_10px_0_#0B3D2E] p-4 sm:p-6 relative hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[14px_14px_0_#0B3D2E] transition-all"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              {cardInner}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
