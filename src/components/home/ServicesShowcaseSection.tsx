"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICE_GROUPS } from "@/data/services";
import type { ServiceGroupId } from "@/types/site";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

type FilterValue = "featured" | ServiceGroupId;

export function ServicesShowcaseSection() {
  const [activeGroup, setActiveGroup] = useState<FilterValue>("featured");

  const visibleServices =
    activeGroup === "featured"
      ? SERVICE_CATEGORIES.filter((item) => item.isFeatured)
      : SERVICE_CATEGORIES.filter((item) => item.groupId === activeGroup);

  return (
    <section
      id="hizmetlerimiz"
      className="border-y border-border-subtle bg-surface-neutral py-14 lg:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              HİZMET ALANLARIMIZ
            </p>
            <h2 className="font-display mt-1.5 text-[26px] leading-tight font-semibold text-text-primary lg:text-[34px]">
              İhtiyaca Göre Şekillenen Modüler Yardım Çalışmalarımız
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
              Acil insani yardımdan yetimhane, okul, medrese ve su kuyusu imarına;
              katarakt ameliyatlarından keçi projesine ve insani diplomasiye kadar
              tüm hizmet başlıklarımızı inceleyebilirsiniz.
            </p>
          </div>

          <Link
            href="/hizmetlerimiz"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-green-text underline-offset-4 hover:underline"
          >
            <span>Tüm Hizmetler Sayfası</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Group Filter Tabs */}
        <div
          role="tablist"
          aria-label="Hizmet kategorisi grupları"
          className="mt-7 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "featured"}
            onClick={() => setActiveGroup("featured")}
            className={`min-h-[42px] rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              activeGroup === "featured"
                ? "bg-brand-green text-white shadow-xs"
                : "border border-border-subtle bg-white text-text-secondary hover:bg-surface-warm hover:text-text-primary"
            }`}
          >
            Öne Çıkanlar
          </button>

          {SERVICE_GROUPS.map((group) => {
            const isSelected = activeGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveGroup(group.id)}
                className={`min-h-[42px] rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-brand-green text-white shadow-xs"
                    : "border border-border-subtle bg-white text-text-secondary hover:bg-surface-warm hover:text-text-primary"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleServices.map((service) => {
            const isRed = service.accentTone === "red";
            return (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <ResponsiveMedia
                  src={service.temporaryImageUrl}
                  alt={service.imageAlt}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  objectPositionClass="object-[center_35%]"
                  placeholderTitle={service.title}
                  placeholderTone={isRed ? "red" : "warm"}
                  iconKey={service.iconKey}
                  className="group-hover:[&_img]:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isRed
                          ? "bg-brand-red-soft text-brand-red-text"
                          : "bg-brand-green-soft text-brand-green-text"
                      }`}
                    >
                      <ServiceIcon iconKey={service.iconKey} className="h-3 w-3" />
                      <span>{service.groupLabel}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-secondary">
                    {service.shortSummary}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
                    <Link
                      href={`/hizmetlerimiz/${service.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green-text transition-transform group-hover:translate-x-0.5"
                    >
                      <span>İncele</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/bagis-yap?tur=${service.slug}`}
                      className={`text-xs font-semibold hover:underline underline-offset-4 ${
                        isRed ? "text-brand-red-text" : "text-text-muted"
                      }`}
                    >
                      Bağış Kodu →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/hizmetlerimiz"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border-[1.5px] border-brand-green-accent bg-white px-6 text-sm font-semibold text-brand-green-text transition-colors hover:bg-brand-green-soft"
          >
            <span>Tüm Hizmet Alanlarını İncele</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
