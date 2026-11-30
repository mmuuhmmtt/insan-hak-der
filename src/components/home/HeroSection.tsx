"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Landmark,
  Pause,
  Play,
} from "lucide-react";
import { HERO_DATA, HERO_SLIDES } from "@/data/homepage";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

const AUTO_ADVANCE_MS = 9500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (isPaused || isHovered || totalSlides <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, totalSlides]);

  function goToPrev() {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }

  function goToNext() {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }

  function handleImageError(slideId: string) {
    setFailedImages((prev) => ({ ...prev, [slideId]: true }));
  }

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalSlides).padStart(2, "0");

  return (
    <section
      aria-label="Öne çıkan insani yardım kampanyaları"
      className="border-b border-border-warm bg-surface-warm pt-4 pb-5 sm:pt-6 sm:pb-6 lg:pt-7"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Framed Rounded Showcase Slider */}
        <div
          className="relative min-h-[540px] w-full overflow-hidden rounded-2xl border border-border-warm/80 bg-[#0d2412] shadow-lg sm:min-h-[500px] sm:rounded-3xl lg:h-[530px] xl:h-[600px] 2xl:h-[660px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Background Slide Images + Forest Green Scrim */}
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
                {/* Brand Forest-Green Fallback Backdrop (visible until photos are added) */}
                <div
                  className={`absolute inset-0 ${
                    slide.badgeTone === "red"
                      ? "bg-gradient-to-br from-[#271014] via-[#132f19] to-[#0a1d0f]"
                      : "bg-gradient-to-br from-[#102d17] via-[#174021] to-[#0a1d0f]"
                  }`}
                />

                {hasImage && slide.imageUrl ? (
                  <Image
                    src={slide.imageUrl}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 1380px) 100vw, 1380px"
                    priority={index === 0}
                    onError={() => handleImageError(slide.id)}
                    className={`object-cover ${
                      slide.objectPositionClass ?? "object-center"
                    }`}
                  />
                ) : null}

                {/* Forest-Green Directional Scrim for High Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#091c0d]/95 via-[#0e2914]/75 to-[#0e2914]/30 lg:bg-gradient-to-r lg:from-[#091c0d]/95 lg:via-[#103017]/75 lg:to-transparent" />
              </div>
            );
          })}

          {/* Top-Right Playback Toggle */}
          <div className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused ? "Slayt geçişini başlat" : "Slayt geçişini duraklat"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Left / Right Glass Navigation Arrows (Desktop) */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Önceki slayt"
            className="absolute top-1/2 left-4 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer lg:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Sonraki slayt"
            className="absolute top-1/2 right-4 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer lg:inline-flex"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dynamic Foreground Overlay Content */}
          <div className="relative z-10 flex h-full min-h-[540px] flex-col justify-end px-6 py-8 sm:min-h-[500px] sm:px-10 sm:py-10 lg:min-h-0 lg:justify-center lg:px-20 lg:py-12">
            <div className="max-w-xl">
              {/* Glass Category Pill */}
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md ${
                  activeSlide.badgeTone === "red"
                    ? "border-brand-red/60 bg-brand-red/85 text-white"
                    : "border-white/25 bg-white/12 text-white"
                }`}
              >
                <ServiceIcon
                  iconKey={activeSlide.iconKey}
                  className="h-3.5 w-3.5"
                />
                <span>{activeSlide.badge}</span>
              </span>

              {/* Counter + Overline */}
              <div className="mt-4 flex items-center gap-3 text-xs font-bold tracking-wider uppercase">
                <span className="text-emerald-300 tabular-nums">
                  {formattedIndex} / {formattedTotal}
                </span>
                <span className="h-px w-6 bg-white/35" aria-hidden="true" />
                <span className="text-white/85">
                  {activeSlide.categoryOverline}
                </span>
              </div>

              {/* Headline with Two-Tone Highlight */}
              <h1 className="font-display mt-3 text-[28px] leading-[1.14] font-bold tracking-[-0.02em] text-white sm:text-[38px] lg:text-[44px] xl:text-[48px]">
                {activeSlide.titleLead}{" "}
                <span className="text-emerald-300">
                  {activeSlide.titleHighlight}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-3.5 max-w-[50ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-[17px]">
                {activeSlide.subtitle}
              </p>

              {/* IBAN Description Code Pill */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs text-white/90 backdrop-blur-sm sm:text-sm">
                <Landmark
                  className="h-3.5 w-3.5 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
                <span>
                  EFT / Havale Açıklama Kodu:{" "}
                  <strong className="font-mono font-bold text-white tabular-nums">
                    {activeSlide.donationCode}
                  </strong>
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={activeSlide.primaryCtaHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:text-base"
                >
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  <span>{activeSlide.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={activeSlide.secondaryCtaHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:text-base"
                >
                  <span>{activeSlide.secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Tab Headline Rail Beneath Hero Card */}
        <div
          role="tablist"
          aria-label="Manşet kampanya seçimi"
          className="mt-3 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setActiveIndex(index)}
                className={`relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer sm:px-4 ${
                  isCurrent
                    ? "border-brand-green bg-white shadow-sm"
                    : "border-border-warm bg-white/75 hover:border-brand-green-accent/50 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isCurrent
                      ? slide.badgeTone === "red"
                        ? "bg-brand-red text-white"
                        : "bg-brand-green text-white"
                      : "bg-brand-green-soft text-brand-green-text"
                  }`}
                >
                  <ServiceIcon iconKey={slide.iconKey} className="h-4 w-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-text-primary sm:text-sm">
                    {slide.tabTitle}
                  </span>
                  <span className="block truncate text-[11px] font-medium text-text-muted sm:text-xs">
                    {slide.tabSubtitle}
                  </span>
                </span>

                {/* Active Left-to-Right Auto-Advance Progress Bar */}
                {isCurrent ? (
                  <span
                    key={`${slide.id}-${activeIndex}`}
                    aria-hidden="true"
                    style={{
                      animationPlayState:
                        isPaused || isHovered ? "paused" : "running",
                    }}
                    className={`hero-tab-progress absolute right-0 bottom-0 left-0 h-[3px] ${
                      slide.badgeTone === "red"
                        ? "bg-brand-red"
                        : "bg-brand-green"
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Thin Urgent Strip */}
        <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-brand-red/15 bg-brand-red-soft px-4 py-3 sm:flex-row sm:items-center sm:px-5">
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
