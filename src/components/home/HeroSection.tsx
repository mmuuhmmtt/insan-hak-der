"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { HERO_DATA, HERO_SLIDES } from "@/data/homepage";

const AUTO_ADVANCE_MS = 6500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (isPaused || isHovered || totalSlides <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, totalSlides]);

  function togglePlayback() {
    setIsPaused((prev) => {
      const nextPaused = !prev;
      const video = videoRef.current;
      if (video) {
        if (nextPaused) {
          video.pause();
        } else {
          void video.play();
        }
      }
      return nextPaused;
    });
  }

  function goToPrev() {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }

  function goToNext() {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }

  function handleImageError(slideId: string) {
    setFailedImages((prev) => ({ ...prev, [slideId]: true }));
  }

  return (
    <section
      aria-label="Öne çıkan insani yardım kampanyaları"
      className="border-b border-border-warm bg-surface-warm"
    >
      {/* Full-Width Showcase Video + Slider */}
      <div
        className="relative h-[460px] w-full overflow-hidden bg-[#122617] sm:h-[510px] lg:h-[560px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Ambient Loop Video (1600x900 16:9) */}
        {HERO_DATA.heroVideoUrl ? (
          <video
            ref={videoRef}
            src={HERO_DATA.heroVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}

        {/* Optional Per-Slide Image Layer + Contrast Scrim */}
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = index === activeIndex;
          const hasImage =
            Boolean(slide.imageUrl) && !failedImages[slide.id];

          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {!HERO_DATA.heroVideoUrl ? (
                <div
                  className={`absolute inset-0 ${
                    slide.badgeTone === "red"
                      ? "bg-gradient-to-br from-[#2a1012] via-[#1c2b1f] to-[#0f2314]"
                      : "bg-gradient-to-br from-[#14351c] via-[#1b4626] to-[#0d2012]"
                  }`}
                />
              ) : null}

              {hasImage && slide.imageUrl ? (
                <Image
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  onError={() => handleImageError(slide.id)}
                  className={`object-cover ${
                    slide.objectPositionClass ?? "object-center"
                  }`}
                />
              ) : null}

              {/* High-Contrast Directional Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/45 lg:to-black/15" />
            </div>
          );
        })}

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col justify-end px-4 pb-16 sm:px-6 sm:pb-18 lg:justify-center lg:px-16 lg:pb-12">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide backdrop-blur-sm ${
                activeSlide.badgeTone === "red"
                  ? "bg-brand-red text-white"
                  : "bg-white/95 text-brand-green-text"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  activeSlide.badgeTone === "red"
                    ? "bg-white"
                    : "bg-brand-green-accent"
                }`}
                aria-hidden="true"
              />
              {activeSlide.badge}
            </span>

            <h1 className="font-display mt-4 text-[28px] leading-[1.16] font-bold tracking-[-0.02em] text-white drop-shadow-sm sm:text-[38px] lg:text-[46px]">
              {activeSlide.title}
            </h1>

            <p className="mt-3.5 max-w-[54ch] text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
              {activeSlide.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={activeSlide.primaryCtaHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-green px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:text-base"
              >
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                <span>{activeSlide.primaryCtaLabel}</span>
              </Link>

              <Link
                href={activeSlide.secondaryCtaHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:text-base"
              >
                <span>{activeSlide.secondaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-4 hidden items-center gap-2 text-xs font-medium text-white/80 sm:inline-flex">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-emerald-300"
                aria-hidden="true"
              />
              <span>{HERO_DATA.trustCaption}</span>
            </p>
          </div>
        </div>

        {/* Left / Right Arrow Buttons */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Önceki slayt"
          className="absolute top-1/2 left-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer lg:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Sonraki slayt"
          className="absolute top-1/2 right-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer lg:inline-flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Bottom Controls: Dots + Counter + Pause */}
        <div className="absolute right-0 bottom-4 left-0 z-20 mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-16">
          <div
            role="tablist"
            aria-label="Vitrin slayt seçimi"
            className="flex items-center gap-2"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${index + 1}. slayt: ${slide.badge}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? "w-8 bg-white"
                      : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-black/45 px-2.5 py-1 text-xs font-semibold text-white/90 tabular-nums backdrop-blur-sm">
              {activeIndex + 1} / {totalSlides}
            </span>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPaused ? "Oynatmayı başlat" : "Oynatmayı duraklat"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Thin Urgent Strip */}
      <div className="mx-auto max-w-[1380px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-brand-red/15 bg-brand-red-soft px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-2.5 sm:items-center">
            <span className="mt-0.5 shrink-0 rounded-full bg-brand-red px-2.5 py-0.5 text-[11px] font-bold text-white sm:mt-0">
              ACİL
            </span>
            <p className="text-sm font-medium text-brand-red-text">
              {HERO_DATA.urgentStripText}
            </p>
          </div>
          <Link
            href={HERO_DATA.urgentStripHref}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-brand-red-text underline-offset-4 hover:underline"
          >
            <span>Destek Bilgileri</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
