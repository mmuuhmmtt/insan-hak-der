"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
} from "lucide-react";
import { HERO_SLIDES } from "@/data/homepage";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

const AUTO_ADVANCE_MS = 7000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (isHovered || totalSlides <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, totalSlides]);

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
      className="border-b border-border-warm bg-surface-warm pt-3 pb-4 sm:pt-4 sm:pb-5 lg:pt-3.5 lg:pb-4"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Framed Rounded Showcase Slider */}
        <div
          className="hero-showcase-frame relative min-h-[350px] w-full overflow-hidden rounded-2xl border border-border-warm/80 bg-[#0d2412] shadow-lg sm:min-h-[380px] sm:rounded-3xl lg:min-h-0"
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
                  <div
                    className={`absolute inset-0 overflow-hidden ${
                      slide.imageOnRight
                        ? "lg:left-[36%] lg:[mask-image:linear-gradient(to_right,transparent,black_25%)]"
                        : ""
                    }`}
                  >
                    <Image
                      src={slide.imageUrl}
                      alt={slide.imageAlt}
                      fill
                      sizes="(max-width: 1380px) 100vw, 1380px"
                      unoptimized
                      priority={index === 0}
                      onError={() => handleImageError(slide.id)}
                      style={
                        isCurrent
                          ? { animationPlayState: isHovered ? "paused" : "running" }
                          : undefined
                      }
                      className={`object-cover ${
                        slide.objectPositionClass ?? "object-center"
                      } ${isCurrent && !slide.imageOnRight ? "hero-ken-burns" : ""}`}
                    />
                  </div>
                ) : null}

                {/* Forest-Green Directional Scrim for High Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#091c0d]/92 via-[#0e2914]/65 to-[#0e2914]/20 lg:bg-gradient-to-r lg:from-[#091c0d]/92 lg:via-[#103017]/55 lg:to-transparent" />
              </div>
            );
          })}

          {/* Left / Right Glass Navigation Arrows (Desktop & Tablet) */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Önceki slayt"
            className="absolute top-1/2 left-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:inline-flex lg:left-4 lg:h-12 lg:w-12"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Sonraki slayt"
            className="absolute top-1/2 right-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:inline-flex lg:right-4 lg:h-12 lg:w-12"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dynamic Foreground Overlay Content */}
          <div className="relative z-10 flex h-full min-h-[350px] flex-col justify-end px-5 pt-6 pb-11 sm:min-h-[380px] sm:px-14 sm:py-8 lg:min-h-0 lg:justify-center lg:px-20 lg:py-5">
            <div key={activeSlide.id} className="hero-text-enter max-w-xl">
              {/* Glass Category Pill */}
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold backdrop-blur-md ${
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
              <div className="mt-2.5 flex items-center gap-3 text-xs font-bold tracking-wider uppercase">
                <span className="text-emerald-300 tabular-nums">
                  {formattedIndex} / {formattedTotal}
                </span>
                <span className="h-px w-6 bg-white/35" aria-hidden="true" />
                <span className="text-white/85">
                  {activeSlide.categoryOverline}
                </span>
              </div>

              {/* Headline with Two-Tone Highlight */}
              <h1 className="font-display mt-2 text-[25px] leading-[1.12] font-bold tracking-[-0.02em] text-white sm:text-[32px] lg:text-[36px] xl:text-[42px]">
                {activeSlide.titleLead}{" "}
                <span className="text-emerald-300">
                  {activeSlide.titleHighlight}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-2 max-w-[50ch] text-sm leading-relaxed text-white/85 sm:text-[15px] lg:text-base">
                {activeSlide.subtitle}
              </p>

              {/* Optional Pricing Tiers (e.g. Gazze Yetimleri / Dünya Yetimleri) */}
              {activeSlide.pricingTiers && activeSlide.pricingTiers.length > 0 ? (
                <div className="mt-3 grid max-w-md grid-cols-2 gap-2.5 sm:gap-3">
                  {activeSlide.pricingTiers.map((tier) => (
                    <div
                      key={tier.label}
                      className="rounded-xl border border-white/25 bg-white/12 px-3.5 py-2 backdrop-blur-md"
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                        {tier.label}
                      </span>
                      <span className="font-display mt-0.5 block text-sm font-bold text-white sm:text-base tabular-nums">
                        {tier.value}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href={activeSlide.primaryCtaHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:px-6 sm:text-base"
                >
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  <span>{activeSlide.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={activeSlide.secondaryCtaHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:text-base"
                >
                  <span>{activeSlide.secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Minimal Slide Dots Inside Frame */}
          {totalSlides > 1 ? (
            <div
              role="tablist"
              aria-label="Slayt seçimi"
              className="absolute right-0 bottom-3.5 left-0 z-20 flex items-center justify-center gap-2"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`${slide.tabTitle} slaytına git`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? "w-7 bg-emerald-300"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
