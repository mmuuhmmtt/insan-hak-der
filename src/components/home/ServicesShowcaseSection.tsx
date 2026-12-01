"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

export function ServicesShowcaseSection() {
  const [activePage, setActivePage] = useState(0);

  const currentSlugs =
    PROJECT_SHOWCASE_SLUGS[activePage] ?? PROJECT_SHOWCASE_SLUGS[0];
  const currentItems = currentSlugs
    .map((slug) => SERVICE_CATEGORIES.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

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
          {currentItems.map((service) => (
            <ServicePortraitCard key={service.slug} service={service} />
          ))}
        </div>

        {/* Centered Pagination Dots */}
        <div
          role="tablist"
          aria-label="Tüm hizmetlerimiz sayfa seçimi"
          className="mt-7 flex items-center justify-center gap-2.5"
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
