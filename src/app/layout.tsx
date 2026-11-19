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
    default: "Bidya Bhushan Nanda | Full-Stack & BSP Engineer",
    template: "%s | Bidya Bhushan Nanda",
  },
  description:
    "Full-Stack & BSP Engineer with an electronics foundation (MAIT '29), Director & Cinematographer (unfocused.nerd), and Creator of Broccoli (calorie & body composition instrument on Google Play).",
  keywords: [
    "Bidya Bhushan Nanda",
    "Full-Stack Engineer",
    "Systems Engineer",
    "BSP Engineer",
    "ARM64 Linux",
    "SM-T295",
    "lk2nd",
    "Zucchini Linux",
    "Kestrel GCS",
    "Habanero Engine",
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
    title: "Bidya Bhushan Nanda | Full-Stack & BSP Engineer, Filmmaker, Creator of Broccoli",
    description:
      "Full-Stack & BSP Engineer with an electronics foundation. ARM64 Linux dual-boot on Samsung SM-T295, Director & Cinematographer (unfocused.nerd), and Creator of Broccoli.",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bidya Bhushan Nanda - Full-Stack & BSP Engineer, Cinematographer, Creator of Broccoli",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bidya Bhushan Nanda | Full-Stack & BSP Engineer",
    description:
      "Full-Stack & BSP Engineer, Filmmaker, and Creator of Broccoli on Google Play.",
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
