"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HIDDEN_SERVICE_LIST_SLUGS, SERVICE_CATEGORIES } from "@/data/services";
import { ServicePortraitCard } from "@/components/services/ServicePortraitCard";
import { useHorizontalSwipe } from "@/lib/use-horizontal-swipe";

const FEATURED_SERVICE_SLUGS = [
  "filistin-ve-gazze-yardimlari",
  "yetim-hamiligi",
  "kurban-calismalari",
  "su-kuyusu-calismalari",
  "acil-yardim-calismalari",
  "katarakt-ameliyatlari",
  "keci-projesi",
  "okul-ve-medrese-imari",
];

const visibleServices = SERVICE_CATEGORIES.filter(({ slug }) => !HIDDEN_SERVICE_LIST_SLUGS.has(slug));
const featuredServices = FEATURED_SERVICE_SLUGS.flatMap((slug) =>
  visibleServices.filter((service) => service.slug === slug),
);
const orderedServices = [
  ...featuredServices,
  ...visibleServices.filter(({ slug }) => !FEATURED_SERVICE_SLUGS.includes(slug)),
];
const cardsPerPage = 4;
const pages = Array.from({ length: Math.ceil(orderedServices.length / cardsPerPage) }, (_, index) =>
  orderedServices.slice(index * cardsPerPage, (index + 1) * cardsPerPage),
);
const arrowClass = "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-white bg-brand-green text-white shadow-lg hover:bg-brand-green-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green";

export function ServicesShowcaseSection({ images }: { images?: Record<string, string> }) {
  const [activePage, setActivePage] = useState(0);
  const totalPages = pages.length;
  const goToPage = (pageIndex: number) => {
    const normalized = ((pageIndex % totalPages) + totalPages) % totalPages;
    setActivePage(normalized);
  };
  const swipe = useHorizontalSwipe((direction) => {
    if (totalPages > 1) goToPage(activePage + direction);
  });

  return (
    <section
      id="hizmetlerimiz"
      className="bg-background py-14 lg:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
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
        <div className={`relative mt-9 ${totalPages > 1 ? "px-3 sm:px-12" : ""}`}>
          {totalPages > 1 ? (
            <>
              <button type="button" onClick={() => goToPage(activePage - 1)} aria-label="Önceki hizmet sayfası" className={`${arrowClass} -left-2 sm:left-0`}>
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => goToPage(activePage + 1)} aria-label="Sonraki hizmet sayfası" className={`${arrowClass} -right-2 sm:right-0`}>
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </>
          ) : null}
          <div
            className="-mx-2 -my-4 touch-[pan-y_pinch-zoom] overflow-hidden px-2 py-4"
            {...swipe}
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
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
                    className={`w-full shrink-0 px-1 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                      isCurrent
                        ? "opacity-100"
                        : "pointer-events-none opacity-50"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-6 lg:grid-cols-4">
                      {pageItems.map((service) => {
                        const managedImage = images?.[`service:${service.slug}`];
                        // Existing CMS installations can still return the previous seeded cover.
                        const isOldCulturalCover = service.slug === "kulturel-faaliyetler" &&
                          managedImage === "/images/kartlar/kulturel-faaliyetler-arakan.png";
                        return (
                          <ServicePortraitCard
                            key={service.slug}
                            service={managedImage && !isOldCulturalCover
                              ? { ...service, temporaryImageUrl: managedImage }
                              : service}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {totalPages > 1 ? (
        <div className="mt-7 flex justify-center">
          <div
            role="group"
            aria-label="Tüm hizmetlerimiz sayfa seçimi"
            className="flex items-center gap-2 rounded-full border border-border-warm/80 bg-white px-3 py-2 shadow-xs"
          >
            {pages.map((_, idx) => {
              const isCurrent = idx === activePage;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  aria-label={`${idx + 1}. sayfa projeleri`}
                  onClick={() => goToPage(idx)}
                  className="group grid size-7 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-brand-green"
                >
                  <span aria-hidden="true" className={`h-2.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${isCurrent ? "w-6 bg-brand-green" : "w-2.5 bg-brand-green/25 group-hover:bg-brand-green/55"}`} />
                </button>
              );
            })}
          </div>

        </div>
        ) : null}

      </div>
    </section>
  );
}
