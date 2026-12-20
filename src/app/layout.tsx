import type { Metadata, Viewport } from "next";
import { Press_Start_2P, Space_Mono, Caveat } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PointerCursor } from "@/components/PointerCursor";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  variable: "--font-pixel",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  weight: "700",
  variable: "--font-hand",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bidyabhushan.in"),
  title: {
    default: "Bidya Bhushan Nanda | Founder of Vnear Labs & Systems Engineer",
    template: "%s | Bidya Bhushan Nanda",
  },
  description:
    "Founder of Vnear Labs and engineer with an electronics foundation (MAIT '29). Building across full-stack software, ARM64 Linux bring-up, UAV flight systems, and local AI on Apple Silicon.",
  keywords: [
    "Bidya Bhushan Nanda",
    "Vnear Labs",
    "Vnear Lab",
    "VnearLabs",
    "Founder Vnear Labs",
    "Vnear Labs Founder",
    "Full-Stack Engineer",
    "Systems Engineer",
    "BSP Engineer",
    "ARM64 Linux",
    "SM-T295",
    "lk2nd",
    "Zucchini Linux",
    "Kestrel GCS",
    "Habanero",
    "Habanero AI",
    "Habanero Local AI",
    "Local Multimodal AI",
    "Apple Silicon MLX",
    "Broccoli App",
    "HOSHCARE",
    "React Native",
    "Next.js",
    "TypeScript",
    "Rust",
    "NestJS",
    "PostgreSQL",
    "Cinematography",
    "MAIT Delhi",
  ],
  authors: [{ name: "Bidya Bhushan Nanda", url: "https://www.bidyabhushan.in" }],
  creator: "Bidya Bhushan Nanda",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.bidyabhushan.in",
    siteName: "Bidya Bhushan Nanda",
    title: "Bidya Bhushan Nanda | Founder of Vnear Labs, Full-Stack, BSP & Local AI",
    description:
      "Founder of Vnear Labs (Broccoli on Google Play), ARM64 Linux dual-boot on Samsung SM-T295, Kestrel UAV GCS, Habanero on Apple Silicon, and Lens.",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bidya Bhushan Nanda - Founder of Vnear Labs, Systems & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bidya Bhushan Nanda | Founder of Vnear Labs & Engineer",
    description:
      "Founder of Vnear Labs. Full-stack products, ARM64 Linux bring-up, Rust flight software, and local AI systems.",
    images: ["/twitter-image.jpg"],
  },
  other: {
    google: "notranslate",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${spaceMono.variable} ${caveat.variable} min-h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col relative bg-[#FFD93B] text-[#0B3D2E] dg overflow-x-clip selection:bg-[#FF5C8A] selection:text-[#0B3D2E]">
        <SmoothScroll>
          <PointerCursor targetSelector="a, button, .btn, .card, input, select, textarea, .cursor-target" />
          <Nav />
          <main className="flex-1 w-full flex flex-col">{children}</main>
          <Footer />
        </SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
