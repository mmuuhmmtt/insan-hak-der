"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICE_GROUPS } from "@/data/services";
import type { ServiceGroupId } from "@/types/site";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

type GroupFilter = "all" | ServiceGroupId;

export function ServicesDirectoryClient() {
  const [group, setGroup] = useState<GroupFilter>("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");

  const filtered = SERVICE_CATEGORIES.filter((item) => {
    const matchesGroup = group === "all" || item.groupId === group;
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
      item.shortSummary.toLocaleLowerCase("tr-TR").includes(normalizedQuery);
    return matchesGroup && matchesQuery;
  });

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-4 shadow-2xs lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Hizmet grupları"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={group === "all"}
            onClick={() => setGroup("all")}
            className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
              group === "all"
                ? "bg-brand-green text-white"
                : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
            }`}
          >
            Tümü ({SERVICE_CATEGORIES.length})
          </button>
          {SERVICE_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={group === g.id}
              onClick={() => setGroup(g.id)}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                group === g.id
                  ? "bg-brand-green text-white"
                  : "border border-border-subtle bg-surface-neutral text-text-secondary hover:text-text-primary"
              }`}
            >
              {g.shortLabel}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hizmet ara (ör. su kuyusu, keçi)..."
            aria-label="Hizmet ara"
            className="min-h-[42px] w-full rounded-lg border border-border-subtle bg-surface-neutral pr-3 pl-10 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-green focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border-subtle bg-white p-10 text-center">
          <p className="text-base font-semibold text-text-primary">
            Aramanızla eşleşen bir hizmet bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setGroup("all");
              setQuery("");
            }}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-lg bg-brand-green px-4 text-sm font-semibold text-white cursor-pointer"
          >
            Tüm 19 Hizmeti Göster
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => {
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholderTitle={service.title}
                  placeholderTone={isRed ? "red" : "warm"}
                  iconKey={service.iconKey}
                  className="group-hover:[&_img]:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isRed
                          ? "bg-brand-red-soft text-brand-red-text"
                          : "bg-brand-green-soft text-brand-green-text"
                      }`}
                    >
                      <ServiceIcon iconKey={service.iconKey} className="h-3 w-3" />
                      <span>{service.groupLabel}</span>
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-semibold text-text-primary">
                    {service.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                    {service.shortSummary}
                  </p>

                  <div className="mt-5 flex items-center gap-3 border-t border-border-subtle pt-4">
                    <Link
                      href={`/hizmetlerimiz/${service.slug}`}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-green px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
                    >
                      <span>Detayları Gör</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/bagis-yap?tur=${service.slug}`}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-border-subtle px-3.5 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
                    >
                      IBAN Kodu
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
