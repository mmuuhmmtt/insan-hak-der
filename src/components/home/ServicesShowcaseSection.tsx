"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

interface ProjectShowcaseConfig {
  slug: string;
  overlayTitle: string;
  cardLabel: string;
  gradientClass: string;
  backdropClass: string;
}

const PROJECT_SHOWCASE_PAGES: ProjectShowcaseConfig[][] = [
  [
    {
      slug: "filistin-ve-gazze-yardimlari",
      overlayTitle: "FİLİSTİN & GAZZE",
      cardLabel: "Filistin ve Gazze Yardımları",
      gradientClass:
        "from-[#6f1217]/95 via-[#8e171d]/55 to-transparent",
      backdropClass: "from-[#2d0a0d] via-[#5c1218] to-[#1a0709]",
    },
    {
      slug: "yetim-hamiligi",
      overlayTitle: "YETİM HAMİLİĞİ",
      cardLabel: "Yetim Hamiliği",
      gradientClass:
        "from-[#133b1d]/95 via-[#1c562a]/55 to-transparent",
      backdropClass: "from-[#0f2f17] via-[#1c4d28] to-[#0a1f0f]",
    },
    {
      slug: "kurban-calismalari",
      overlayTitle: "KURBAN",
      cardLabel: "Kurban Çalışmaları",
      gradientClass:
        "from-[#5d3311]/95 via-[#7c4619]/50 to-transparent",
      backdropClass: "from-[#2b1808] via-[#4a2b0f] to-[#1a0f05]",
    },
    {
      slug: "su-kuyusu-calismalari",
      overlayTitle: "SU KUYUSU",
      cardLabel: "Su Kuyusu Çalışmaları",
      gradientClass:
        "from-[#0e3c38]/95 via-[#155952]/55 to-transparent",
      backdropClass: "from-[#0a2926] via-[#134742] to-[#071d1a]",
    },
  ],
  [
    {
      slug: "acil-yardim-calismalari",
      overlayTitle: "ACİL YARDIM",
      cardLabel: "Acil Yardım Çalışmaları",
      gradientClass:
        "from-[#7c151a]/95 via-[#9c1d23]/55 to-transparent",
      backdropClass: "from-[#320a0d] via-[#661419] to-[#1d0708]",
    },
    {
      slug: "katarakt-ameliyatlari",
      overlayTitle: "KATARAKT",
      cardLabel: "Katarakt Ameliyatları",
      gradientClass:
        "from-[#144323]/95 via-[#1f6234]/55 to-transparent",
      backdropClass: "from-[#0c2d17] via-[#174d29] to-[#091f10]",
    },
    {
      slug: "keci-projesi",
      overlayTitle: "KEÇİ PROJESİ",
      cardLabel: "Keçi Projesi",
      gradientClass:
        "from-[#5c3c13]/95 via-[#7d521b]/55 to-transparent",
      backdropClass: "from-[#2a1b08] via-[#4a310f] to-[#1a1105]",
    },
    {
      slug: "okul-ve-medrese-imari",
      overlayTitle: "OKUL & MEDRESE",
      cardLabel: "Okul ve Medrese İmarı",
      gradientClass:
        "from-[#14392c]/95 via-[#1e5441]/55 to-transparent",
      backdropClass: "from-[#0b241b] via-[#164232] to-[#081913]",
    },
  ],
];

export function ServicesShowcaseSection() {
  const [activePage, setActivePage] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentItems = PROJECT_SHOWCASE_PAGES[activePage] ?? PROJECT_SHOWCASE_PAGES[0];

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

        {/* 4-Column Portrait Card Row */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {currentItems.map((card) => {
            const service = SERVICE_CATEGORIES.find(
              (item) => item.slug === card.slug
            );
            if (!service) return null;

            const hasImage =
              Boolean(service.temporaryImageUrl) && !failedImages[service.slug];

            return (
              <Link
                key={service.slug}
                href={`/hizmetlerimiz/${service.slug}`}
                className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/40 rounded-2xl"
              >
                <div className="relative aspect-[9/15] w-full overflow-hidden rounded-2xl border border-border-warm/70 shadow-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                  {/* Backdrop Fallback */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${card.backdropClass}`}
                  />

                  {hasImage && service.temporaryImageUrl ? (
                    <Image
                      src={service.temporaryImageUrl}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [service.slug]: true,
                        }))
                      }
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center pb-16 opacity-25">
                      <ServiceIcon
                        iconKey={service.iconKey}
                        className="h-24 w-24 text-white"
                      />
                    </div>
                  )}

                  {/* Bottom Tinted Gradient Overlay */}
                  <div
                    className={`absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t ${card.gradientClass}`}
                  />

                  {/* Top Subtle Badge */}
                  {service.accentTone === "red" ? (
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-brand-red/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs backdrop-blur-xs">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-white"
                        aria-hidden="true"
                      />
                      Acil Destek
                    </span>
                  ) : null}

                  {/* Bold Uppercase Title Overlaid Inside Card Bottom */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                    <span className="font-display block text-[22px] leading-[1.08] font-extrabold tracking-tight text-white uppercase italic drop-shadow-sm sm:text-[24px]">
                      {card.overlayTitle}
                    </span>
                  </div>
                </div>

                {/* Centered Title-Case Label Below Card */}
                <span className="mt-3.5 text-center text-base font-bold text-brand-green-text transition-colors group-hover:text-brand-green">
                  {card.cardLabel}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Centered Pagination Dots */}
        <div
          role="tablist"
          aria-label="Tüm hizmetlerimiz sayfa seçimi"
          className="mt-7 flex items-center justify-center gap-2.5"
        >
          {PROJECT_SHOWCASE_PAGES.map((_, idx) => {
            const isCurrent = idx === activePage;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`${idx + 1}. sayfa projeleri`}
                onClick={() => setActivePage(idx)}
                className={`h-3 w-3 rounded-full border transition-all cursor-pointer ${
                  isCurrent
                    ? "border-brand-green bg-brand-green scale-110"
                    : "border-brand-green-accent/60 bg-transparent hover:border-brand-green"
                }`}
              />
            );
          })}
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
