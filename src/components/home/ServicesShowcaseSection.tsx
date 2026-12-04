"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { ServicePortraitCard } from "@/components/services/ServicePortraitCard";

const PROJECT_SHOWCASE_SLUGS: readonly (readonly string[])[] = [
  [
    "filistin-ve-gazze-yardimlari",
    "yetim-hamiligi",
    "kurban-calismalari",
    "su-kuyusu-calismalari",
  ],
  [
    "acil-yardim-calismalari",
    "katarakt-ameliyatlari",
    "keci-projesi",
    "okul-ve-medrese-imari",
  ],
];

const CARD_STAGGER_CLASSES = [
  "delay-0",
  "delay-75",
  "delay-150",
  "delay-200",
] as const;

export function ServicesShowcaseSection() {
  const [activePage, setActivePage] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const totalPages = PROJECT_SHOWCASE_SLUGS.length;

  const pages = PROJECT_SHOWCASE_SLUGS.map((slugs) =>
    slugs
      .map((slug) => SERVICE_CATEGORIES.find((item) => item.slug === slug))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
  );

  const goToPage = (pageIndex: number) => {
    const normalized = ((pageIndex % totalPages) + totalPages) % totalPages;
    setActivePage(normalized);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    goToPage(deltaX > 0 ? activePage + 1 : activePage - 1);
  };

  return (
    <section
      id="hizmetlerimiz"
      className="bg-background py-14 lg:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Flanking Hairline Rules */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="h-px flex-1 bg-border-warm" aria-hidden="true" />
            <h2 className="font-display text-[28px] leading-tight font-bold text-brand-green-text sm:text-[34px]">
              Tüm Hizmetlerimiz
            </h2>
            <span className="h-px flex-1 bg-border-warm" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
            Yurt içinde ve dünyanın mazlum coğrafyalarında insani yardım ve kalıcı
            eser projelerimizi hayata geçiriyoruz.
          </p>
        </div>

        {/* Smooth Sliding 4-Column Portrait Showcase */}
        <div className="relative mt-9">
          <div
            className="-mx-2 overflow-hidden px-2 py-4 -my-4"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `translate3d(-${activePage * 100}%, 0, 0)`,
              }}
            >
              {pages.map((pageItems, pageIdx) => {
                const isCurrent = pageIdx === activePage;
                return (
                  <div
                    key={pageIdx}
                    aria-hidden={!isCurrent}
                    inert={!isCurrent}
                    className={`w-full shrink-0 px-1 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent
                        ? "opacity-100 scale-100"
                        : "pointer-events-none opacity-25 scale-[0.97]"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-6 lg:grid-cols-4">
                      {pageItems.map((service, cardIdx) => (
                        <div
                          key={service.slug}
                          className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            CARD_STAGGER_CLASSES[cardIdx] ?? "delay-0"
                          } ${
                            isCurrent
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-0"
                          }`}
                        >
                          <ServicePortraitCard service={service} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Navigation Controls: Compact Arrows + Pill Dots */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => goToPage(activePage - 1)}
            aria-label="Önceki hizmet sayfası"
            className="inline-flex size-11 items-center justify-center sm:size-9 rounded-full border border-border-warm bg-white text-brand-green-text shadow-xs transition-all duration-200 hover:border-brand-green hover:bg-brand-green-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Tüm hizmetlerimiz sayfa seçimi"
            className="flex items-center gap-2 rounded-full border border-border-warm/80 bg-white px-3 py-2 shadow-xs"
          >
            {PROJECT_SHOWCASE_SLUGS.map((_, idx) => {
              const isCurrent = idx === activePage;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${idx + 1}. sayfa projeleri`}
                  onClick={() => goToPage(idx)}
                  className={`h-2.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    isCurrent
                      ? "w-8 bg-brand-green"
                      : "w-2.5 bg-brand-green/25 hover:bg-brand-green/55"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToPage(activePage + 1)}
            aria-label="Sonraki hizmet sayfası"
            className="inline-flex size-11 items-center justify-center sm:size-9 rounded-full border border-border-warm bg-white text-brand-green-text shadow-xs transition-all duration-200 hover:border-brand-green hover:bg-brand-green-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Link to Full Services Directory */}
        <div className="mt-7 flex justify-center">
          <Link
            href="/hizmetlerimiz"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border-[1.5px] border-brand-green-accent bg-white px-5 text-sm font-semibold text-brand-green-text transition-colors hover:bg-brand-green-soft"
          >
            <span>Tüm Faaliyet ve Hizmetlerimizi İncele</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
