// Lens Videography Catalog
export interface LensVideo {
  id: string;
  title: string;
  subtitle: string;
  gear: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  aspectRatio: string;
  aspectLabel: string;
  isVertical: boolean;
  hasAudio: boolean;
  isHero: boolean;
  duration: number;
  instagramUrl: string;
}

export const LENS_VIDEOS: LensVideo[] = [
  {
    id: "cp-night",
    title: "CP NIGHT // COLOR GRADE",
    subtitle: "Dusk-to-night street study at Connaught Place with teal-amber shadow separation and halation control.",
    gear: "DAVINCI RESOLVE · 4:3 CINE · 25FPS",
    src: "/videos/lens/cp-night.mp4",
    poster: "/images/lens/video-posters/cp-night.jpg",
    width: 1440,
    height: 1080,
    aspectRatio: "1440/1080",
    aspectLabel: "4:3",
    isVertical: false,
    hasAudio: true,
    isHero: true,
    duration: 31.0,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "colour-grade-red-fort",
    title: "RED FORT // SPLIT GRADE",
    subtitle: "Vertical before-and-after log-to-grade comparison through Old Delhi morning street haze.",
    gear: "DAVINCI RESOLVE · 9:16 VERTICAL · 25FPS",
    src: "/videos/lens/colour-grade-red-fort.mp4",
    poster: "/images/lens/video-posters/colour-grade-red-fort.jpg",
    width: 720,
    height: 1280,
    aspectRatio: "720/1280",
    aspectLabel: "9:16",
    isVertical: true,
    hasAudio: true,
    isHero: false,
    duration: 27.6,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "delhi-metro-color-grade",
    title: "DELHI METRO // COLOR GRADE",
    subtitle: "Warm crimson-framed transit study across underground platforms, escalators, and fluorescent sodium light.",
    gear: "DAVINCI RESOLVE · 4:3 CINE · 25FPS",
    src: "/videos/lens/delhi-metro-color-grade.mp4",
    poster: "/images/lens/video-posters/delhi-metro-color-grade.jpg",
    width: 1420,
    height: 1080,
    aspectRatio: "1420/1080",
    aspectLabel: "4:3",
    isVertical: false,
    hasAudio: true,
    isHero: false,
    duration: 30.0,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "drive-safe",
    title: "DRIVE SAFE // NIGHT MOTION",
    subtitle: "Late-night headlight trails, wet asphalt reflections, and deep-contrast widescreen grading.",
    gear: "DAVINCI RESOLVE · 16:9 WIDE · 25FPS",
    src: "/videos/lens/drive-safe.mp4",
    poster: "/images/lens/video-posters/drive-safe.jpg",
    width: 1920,
    height: 1080,
    aspectRatio: "1920/1080",
    aspectLabel: "16:9",
    isVertical: false,
    hasAudio: true,
    isHero: false,
    duration: 30.2,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "colour-grade-rithala",
    title: "RITHALA // STREET GRADE",
    subtitle: "Full-bleed 4:3 neighborhood observation grading muted winter sun, yellow autos, and marigold blooms.",
    gear: "DAVINCI RESOLVE · 4:3 CINE · 24FPS",
    src: "/videos/lens/colour-grade-rithala.mp4",
    poster: "/images/lens/video-posters/colour-grade-rithala.jpg",
    width: 1420,
    height: 1080,
    aspectRatio: "1420/1080",
    aspectLabel: "4:3",
    isVertical: false,
    hasAudio: true,
    isHero: false,
    duration: 35.0,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "colour-grade-5",
    title: "NIGHT CART // GRADE 05",
    subtitle: "Short widescreen vignette isolating tungsten street-cart glow against deep midnight shadows.",
    gear: "DAVINCI RESOLVE · 16:9 WIDE · 25FPS",
    src: "/videos/lens/colour-grade-5.mp4",
    poster: "/images/lens/video-posters/colour-grade-5.jpg",
    width: 1920,
    height: 1080,
    aspectRatio: "1920/1080",
    aspectLabel: "16:9",
    isVertical: false,
    hasAudio: true,
    isHero: false,
    duration: 12.4,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "hero-dark",
    title: "DARK NOCTURNE",
    subtitle: "Low-light cinema study, 24fps high-latitude tone mapping in DaVinci Resolve.",
    gear: "DAVINCI RESOLVE · 4:3 CINE · 24FPS",
    src: "/videos/lens/hero-dark.mp4",
    poster: "/images/lens/video-posters/hero-dark.jpg",
    width: 1920,
    height: 1440,
    aspectRatio: "1920/1440",
    aspectLabel: "4:3",
    isVertical: false,
    hasAudio: true,
    isHero: false,
    duration: 34.6,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
  {
    id: "nss-collab",
    title: "COMMUNITY & COLLAB",
    subtitle: "Event documentary coverage, high-energy festival atmosphere, live audio capture.",
    gear: "DAVINCI RESOLVE · 9:16 VERTICAL · 24FPS",
    src: "/videos/lens/nss-collab.mp4",
    poster: "/images/lens/video-posters/nss-collab.jpg",
    width: 608,
    height: 1080,
    aspectRatio: "608/1080",
    aspectLabel: "9:16",
    isVertical: true,
    hasAudio: true,
    isHero: false,
    duration: 20.0,
    instagramUrl: "https://www.instagram.com/unfocused.nerd/",
  },
];

export const HERO_VIDEO: LensVideo = LENS_VIDEOS.find((v) => v.isHero) || LENS_VIDEOS[0];
