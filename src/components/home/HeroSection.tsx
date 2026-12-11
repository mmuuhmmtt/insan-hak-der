"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
} from "lucide-react";
import { HERO_SLIDES } from "@/data/homepage";
import type { HeroSlideItem } from "@/types/site";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { useHorizontalSwipe } from "@/lib/use-horizontal-swipe";

const AUTO_ADVANCE_MS = 7000;

export function HeroSection({ slides = HERO_SLIDES }: { slides?: HeroSlideItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [imageStates, setImageStates] = useState<Record<string, "loaded" | "failed">>({});

  const totalSlides = slides.length;
  const swipe = useHorizontalSwipe(stepSlide);
  const firstImage = slides[0]?.imageUrl;
  const prepareOtherImages = !firstImage || Boolean(imageStates[firstImage]);

  const selectSlide = useCallback((index: number) => {
    const imageUrl = slides[index]?.imageUrl;
    if (imageUrl && !imageStates[imageUrl]) {
      setPendingIndex(index);
    } else {
      setActiveIndex(index);
      setPendingIndex(null);
    }
  }, [imageStates, slides]);

  useEffect(() => {
    if (isHovered || hasFocus || isTouching || !prepareOtherImages || pendingIndex !== null || totalSlides <= 1) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const timer = window.setInterval(() => {
      if (!document.hidden && !reducedMotion.matches) {
        selectSlide((activeIndex + 1) % totalSlides);
      }
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, hasFocus, isHovered, isTouching, pendingIndex, prepareOtherImages, selectSlide, totalSlides]);

  function stepSlide(direction: -1 | 1) {
    if (totalSlides > 1) {
      selectSlide(((pendingIndex ?? activeIndex) + direction + totalSlides) % totalSlides);
    }
  }

  function handleImageSettled(index: number, imageUrl: string, state: "loaded" | "failed") {
    setImageStates((prev) => ({ ...prev, [imageUrl]: state }));
    if (pendingIndex === index) {
      setActiveIndex(index);
      setPendingIndex(null);
    }
  }

  const formattedTotal = String(totalSlides).padStart(2, "0");

  return (
    <section
      aria-label="Öne çıkan insani yardım kampanyaları"
      className="border-b border-border-warm bg-surface-warm pt-3 pb-4 sm:pt-4 sm:pb-5 lg:pt-3.5 lg:pb-4"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Framed Rounded Showcase Slider */}
        <div
          className="hero-showcase-frame relative min-h-[350px] w-full touch-[pan-y_pinch-zoom] overflow-hidden rounded-2xl border border-border-warm/80 bg-[#0d2412] shadow-lg max-lg:[container-type:inline-size] sm:min-h-[380px] sm:rounded-3xl lg:min-h-0"
          onTouchStart={(event) => {
            setIsTouching(true);
            swipe.onTouchStart(event);
          }}
          onTouchEnd={(event) => {
            swipe.onTouchEnd(event);
            setIsTouching(event.touches.length > 0);
          }}
          onTouchCancel={(event) => {
            swipe.onTouchCancel();
            setIsTouching(event.touches.length > 0);
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setHasFocus(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
          }}
        >
          {/* On narrow screens the photo sits above the campaign text. */}
          <div className="absolute inset-x-0 top-0 h-[var(--hero-mobile-photo-height)] bg-[#091c0d] lg:inset-0 lg:h-auto">
            {slides.map((slide, index) => {
              const isCurrent = index === activeIndex;
              const isPending = index === pendingIndex;
              const imageUrl = slide.imageUrl;
              // Let the first image finish before starting the remaining background downloads.
              const shouldLoad = index === 0 || isCurrent || isPending || prepareOtherImages;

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

                  {shouldLoad && imageUrl && imageStates[imageUrl] !== "failed" ? (
                    <div
                      className={`absolute inset-0 overflow-hidden ${
                        slide.wideImageOnRight
                          ? "lg:left-auto lg:w-auto lg:max-w-[75%] lg:aspect-[4/3] lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]"
                          : slide.imageOnRight
                            ? "lg:left-[36%] lg:[mask-image:linear-gradient(to_right,transparent,black_25%)]"
                            : ""
                      }`}
                    >
                      <Image
                        src={imageUrl}
                        alt={slide.imageAlt}
                        fill
                        quality={85}
                        sizes={slide.wideImageOnRight
                          ? "(min-width: 1380px) 987px, (min-width: 1024px) calc(75vw - 48px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                          : slide.imageOnRight
                            ? "(min-width: 1380px) 844px, (min-width: 1024px) calc(64vw - 41px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                            : "(min-width: 1380px) 1316px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"}
                        preload={index === 0}
                        loading={index === 0 ? undefined : "eager"}
                        fetchPriority={index === 0 ? undefined : isPending ? "high" : "low"}
                        onLoad={() => handleImageSettled(index, imageUrl, "loaded")}
                        onError={() => handleImageSettled(index, imageUrl, "failed")}
                        className={`object-contain max-lg:object-center ${slide.wideImageOnRight ? "" : "lg:object-cover"} ${
                          slide.objectPositionClass ?? "object-center"
                        }`}
                      />
                    </div>
                  ) : null}

                  {/* Forest-Green Directional Scrim for High Contrast */}
                  <div className="absolute inset-0 hidden bg-gradient-to-r from-[#091c0d]/92 via-[#103017]/55 to-transparent lg:block" />
                </div>
              );
            })}

            {/* Left / Right Glass Navigation Arrows (Desktop & Tablet) */}
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Önceki slayt"
              className="absolute top-1/2 left-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:inline-flex lg:left-4 lg:h-12 lg:w-12"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Sonraki slayt"
              className="absolute top-1/2 right-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:inline-flex lg:right-4 lg:h-12 lg:w-12"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile slides share rows so their text and actions stay aligned. */}
          <div className="relative z-10 grid px-4 pb-12 sm:px-14 max-lg:grid-rows-[repeat(7,auto)] max-lg:pt-[calc(var(--hero-mobile-photo-height)+1.25rem)] lg:min-h-[inherit] lg:items-center lg:px-20 lg:pt-7 lg:pb-14">
            {slides.map((slide, index) => {
              const isCurrent = index === activeIndex;
              const Heading = isCurrent ? "h1" : "p";
              const formattedIndex = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={slide.id}
                  inert={!isCurrent}
                  className={`col-start-1 row-start-1 w-full max-w-xl max-lg:row-end-8 max-lg:grid max-lg:grid-rows-subgrid max-lg:items-start ${isCurrent ? "hero-text-enter" : "invisible"}`}
                >
                    {/* Glass Category Pill */}
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold backdrop-blur-md max-lg:justify-self-start ${
                        slide.badgeTone === "red"
                          ? "border-brand-red/60 bg-brand-red/85 text-white"
                          : "border-white/25 bg-white/12 text-white"
                      }`}
                    >
                      <ServiceIcon
                        iconKey={slide.iconKey}
                        className="h-3.5 w-3.5"
                      />
                      <span>{slide.badge}</span>
                    </span>

                    {/* Counter + Overline */}
                    <div className="mt-2.5 flex items-center gap-3 text-xs font-bold tracking-wider uppercase">
                      <span className="text-emerald-300 tabular-nums">
                        {formattedIndex} / {formattedTotal}
                      </span>
                      <span className="h-px w-6 bg-white/35" aria-hidden="true" />
                      <span className="text-white/85">
                        {slide.categoryOverline}
                      </span>
                    </div>

                    {/* Headline with Two-Tone Highlight */}
                    <Heading className="font-display mt-2 text-[25px] leading-[1.12] font-bold tracking-[-0.02em] text-white sm:text-[32px] lg:text-[36px] xl:text-[42px]">
                      {slide.titleLead}{" "}
                      <span className="text-emerald-300">
                        {slide.titleHighlight}
                      </span>
                    </Heading>

                    {/* Subtitle */}
                    <p className="mt-2 max-w-[50ch] text-sm leading-relaxed text-white/85 sm:text-[15px] lg:text-base">
                      {slide.subtitle}
                    </p>

                    {/* Optional Pricing Tiers (e.g. Gazze Yetimleri / Dünya Yetimleri) */}
                    {slide.pricingTiers && slide.pricingTiers.length > 0 ? (
                      <div className="mt-3 grid max-w-md grid-cols-2 gap-2.5 sm:gap-3 max-lg:row-start-5 max-lg:justify-self-start">
                        {slide.pricingTiers.map((tier) => (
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
                    {slide.pricingNote ? (
                      <p className="mt-2.5 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/75 px-3 py-1.5 text-xs font-semibold text-emerald-50 sm:text-sm max-lg:row-start-6">
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-300" aria-hidden="true" />
                        {slide.pricingNote}
                      </p>
                    ) : null}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-3 max-lg:row-start-7 max-lg:grid max-lg:grid-cols-2 max-lg:items-stretch max-lg:gap-2 max-lg:self-stretch max-lg:pt-4 lg:mt-4 lg:justify-start">
                      <Link
                        href={slide.primaryCtaHref}
                        prefetch={isCurrent ? null : false}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:px-6 sm:text-base max-lg:min-w-0 max-lg:gap-1.5 max-lg:px-2 max-lg:text-center"
                      >
                        <HeartHandshake className="size-5 shrink-0" aria-hidden="true" />
                        <span>{slide.primaryCtaLabel}</span>
                        <ArrowRight className="size-4 shrink-0 max-[420px]:hidden" aria-hidden="true" />
                      </Link>

                      <Link
                        href={slide.secondaryCtaHref}
                        prefetch={isCurrent ? null : false}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60 sm:text-base max-lg:min-w-0 max-lg:gap-1.5 max-lg:px-2 max-lg:text-center"
                      >
                        <span>{slide.secondaryCtaLabel}</span>
                        <ArrowRight className="size-4 shrink-0 max-[420px]:hidden" aria-hidden="true" />
                      </Link>
                    </div>
                </div>
              );
            })}
          </div>

          {/* Minimal Slide Dots Inside Frame */}
          {totalSlides > 1 ? (
            <div
              role="group"
              aria-label="Slayt seçimi"
              className="absolute right-0 bottom-0 left-0 z-20 flex items-center justify-center"
            >
              {slides.map((slide, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-current={isCurrent ? "true" : undefined}
                    aria-label={`${slide.tabTitle} slaytına git`}
                    onClick={() => selectSlide(index)}
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 rounded-full ${isCurrent ? "w-7 bg-emerald-300" : "w-2 bg-white/60"}`}
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
