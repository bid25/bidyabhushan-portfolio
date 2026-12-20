"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { LensPhoto } from "@/data/lensPhotos";

interface HeroPhotoReelProps {
  photos: LensPhoto[];
  intervalMs?: number;
}

export function HeroPhotoReel({
  photos,
  intervalMs = 2000,
}: HeroPhotoReelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = useCallback(
    (nextIdx: number, dir?: 1 | -1) => {
      const normalized = (nextIdx + photos.length) % photos.length;
      elapsedRef.current = 0;
      lastTsRef.current = null;
      setProgress(0);
      setActiveIndex((curr) => {
        if (normalized === curr) return curr;
        setPrevIndex(curr);
        setDirection(dir ?? (normalized > curr ? 1 : -1));
        return normalized;
      });
    },
    [photos.length]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  // Instagram-Stories-style rAF progress clock locked 1:1 with the 2s slide timeout
  useEffect(() => {
    if (isPaused || reducedMotion || photos.length <= 1) {
      lastTsRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      if (lastTsRef.current === null) {
        lastTsRef.current = now;
      }
      const delta = Math.min(now - lastTsRef.current, 100);
      lastTsRef.current = now;
      elapsedRef.current += delta;

      const ratio = Math.min(1, elapsedRef.current / intervalMs);
      setProgress(ratio);

      if (elapsedRef.current >= intervalMs) {
        elapsedRef.current = 0;
        lastTsRef.current = now;
        setProgress(0);
        setActiveIndex((curr) => {
          const next = (curr + 1) % photos.length;
          setPrevIndex(curr);
          setDirection(1);
          return next;
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastTsRef.current = null;
    };
  }, [isPaused, reducedMotion, intervalMs, photos.length]);

  const current = photos[activeIndex] || photos[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div
      className="relative border-3 sm:border-6 border-[#0F1517] shadow-[5px_5px_0_#C99A55] sm:shadow-[12px_12px_0_#C99A55] bg-[#070B0C] p-2 sm:p-4 overflow-hidden flex flex-col justify-between"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured photography reel"
    >
      {/* Viewfinder Frame */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] border-2 sm:border-4 border-[#0F1517] overflow-hidden bg-[#070B0C] select-none">
        {/* Stacked Slides for Smooth Cross-Dissolve + Gentle Scale Settle */}
        {photos.map((photo, idx) => {
          const isActive = idx === activeIndex;
          const isPrev = idx === prevIndex;

          const transformStyle = isActive
            ? "translate3d(0, 0, 0) scale(1)"
            : isPrev
            ? `translate3d(${direction * -1.4}%, 0, 0) scale(1.025)`
            : `translate3d(${direction * 1.8}%, 0, 0) scale(1.045)`;

          return (
            <div
              key={photo.id}
              aria-hidden={!isActive}
              className="absolute inset-0 will-change-[opacity,transform]"
              style={{
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 2 : isPrev ? 1 : 0,
                transform: reducedMotion ? "none" : transformStyle,
                transition: reducedMotion
                  ? "opacity 160ms ease-out"
                  : "opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 580ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={idx === 0}
                loading="eager"
              />
            </div>
          );
        })}

        {/* Subtle Viewfinder Corner Brackets */}
        <div className="pointer-events-none absolute inset-2 sm:inset-3 z-10">
          <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#EDE6D8]/70" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#EDE6D8]/70" />
          <span className="absolute bottom-5 left-0 w-3 h-3 border-b-2 border-l-2 border-[#EDE6D8]/70" />
          <span className="absolute bottom-5 right-0 w-3 h-3 border-b-2 border-r-2 border-[#EDE6D8]/70" />
        </div>

        {/* Top-Left Telemetry Badge */}
        <div
          className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-20 bg-[#0F1517]/92 !text-[#C99A55] font-mono text-[9px] sm:text-[11px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 border-2 border-[#C99A55] shadow-[2px_2px_0_#070B0C] tabular-nums"
          style={{ color: "#C99A55" }}
        >
          FIG. {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} // HERO REEL
        </div>

        {/* Top-Right Compact Viewfinder Controls */}
        <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-20 flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero frame"
            className="w-7 h-7 sm:w-8 sm:h-8 bg-[#0F1517]/90 hover:bg-[#C99A55] text-[#EDE6D8] hover:text-[#0F1517] border-2 border-[#EDE6D8]/80 flex items-center justify-center cursor-pointer active:scale-95 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume hero slideshow" : "Pause hero slideshow"}
            className="w-7 h-7 sm:w-8 sm:h-8 bg-[#0F1517]/90 hover:bg-[#C99A55] text-[#EDE6D8] hover:text-[#0F1517] border-2 border-[#EDE6D8]/80 flex items-center justify-center cursor-pointer active:scale-95 transition-colors"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero frame"
            className="w-7 h-7 sm:w-8 sm:h-8 bg-[#0F1517]/90 hover:bg-[#C99A55] text-[#EDE6D8] hover:text-[#0F1517] border-2 border-[#EDE6D8]/80 flex items-center justify-center cursor-pointer active:scale-95 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Bottom Instagram-Stories-Style Segmented Progress Bar */}
        <div className="absolute bottom-0 inset-x-0 z-20 bg-[#070B0C]/80 px-2.5 sm:px-3.5 py-2 border-t border-[#EDE6D8]/20">
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {photos.map((photo, idx) => {
              const isCurrent = idx === activeIndex;
              const isPast = idx < activeIndex;
              const fillScale = isPast ? 1 : isCurrent ? (reducedMotion ? 1 : progress) : 0;

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View frame ${idx + 1}: ${photo.title}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="group relative h-3 flex items-center cursor-pointer focus:outline-none"
                >
                  <span className="w-full h-[3.5px] bg-[#EDE6D8]/25 overflow-hidden relative block">
                    <span
                      className={`absolute inset-0 will-change-transform ${
                        isCurrent ? "bg-[#FF5C8A]" : "bg-[#C99A55]"
                      }`}
                      style={{
                        transform: `scaleX(${fillScale})`,
                        transformOrigin: "left center",
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Synchronized Metadata & Instagram Strip */}
      <div className="mt-2.5 sm:mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-2.5 !text-[#EDE6D8] px-1 pb-1">
        <div
          key={`meta-${current.id}`}
          className="min-w-0 flex-1 transition-opacity duration-300"
        >
          <div
            className="font-pixel text-xs sm:text-base !text-[#EDE6D8] uppercase tracking-tight leading-snug"
            style={{ color: "#EDE6D8" }}
          >
            {current.title}
          </div>
          <div
            className="font-mono text-[10px] sm:text-[11px] !text-[#C99A55] mt-0.5 tracking-wider truncate"
            style={{ color: "#C99A55" }}
          >
            {current.gear}
          </div>
        </div>

        <a
          href={current.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bt self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#FF5C8A] hover:bg-[#C99A55] text-[#0F1517] font-mono font-bold text-[11px] sm:text-xs tracking-wider border-2 border-[#EDE6D8] shadow-[2px_2px_0_#070B0C] sm:shadow-[3px_3px_0_#070B0C] shrink-0 whitespace-nowrap"
        >
          <span>@unfocused.nerd ↗</span>
        </a>
      </div>
    </div>
  );
}
