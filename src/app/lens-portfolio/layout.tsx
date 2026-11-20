import type { Metadata } from "next";
import { Archivo_Black, IBM_Plex_Mono } from "next/font/google";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex",
});

export const metadata: Metadata = {
  title: "Creative Portfolio & Lens | Bidya Bhushan Nanda",
  description:
    "Cinematography, visual direction, and photography showcase by Bidya Bhushan Nanda (unfocused.nerd). Night cinematography, concert films, wildlife, and visual storyboards.",
  keywords: [
    "Bidya Bhushan Nanda",
    "unfocused.nerd",
    "bid25",
    "Cinematography",
    "Director of Photography",
    "Visual Storyboard",
    "Concert Photography",
    "Wildlife Photography",
    "Night Cinematography",
    "Visual Portfolio",
  ],
  alternates: {
    canonical: "/lens-portfolio",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.bidyabhushan.in/lens-portfolio",
    title: "Bidya Bhushan Nanda | Cinematography & Visual Portfolio",
    description:
      "Visual direction, cinematography, and photography showcase by Bidya Bhushan Nanda (unfocused.nerd).",
    images: [
      {
        url: "/images/lens/storyboard/hero.png",
        width: 1200,
        height: 630,
        alt: "Bidya Bhushan Nanda - Cinematography & Visual Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bidya Bhushan Nanda | Cinematography & Visual Portfolio",
    description:
      "Visual direction and photography showcase by Bidya Bhushan Nanda (unfocused.nerd).",
    images: ["/images/lens/storyboard/hero.png"],
  },
};

const lensStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Bidya Bhushan Nanda - Creative & Cinematography Showcase",
  url: "https://www.bidyabhushan.in/lens-portfolio",
  mainEntity: {
    "@type": "Person",
    name: "Bidya Bhushan Nanda",
    alternateName: [
      "Bidya Bhushan Nanda",
      "unfocused.nerd",
      "bid25",
    ],
    jobTitle: ["Director & Cinematographer", "Photographer"],
    url: "https://www.bidyabhushan.in",
    sameAs: [
      "https://www.instagram.com/unfocused.nerd/",
      "https://github.com/bid25",
    ],
  },
};

export default function LensPortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${archivoBlack.variable} ${ibmPlexMono.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lensStructuredData) }}
      />
      {children}
    </div>
  );
}

