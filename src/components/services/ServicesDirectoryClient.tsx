"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICE_GROUPS } from "@/data/services";
import type { ServiceGroupId } from "@/types/site";
import { ServicePortraitCard } from "@/components/services/ServicePortraitCard";

type GroupFilter = "all" | ServiceGroupId;

const HIDDEN_DIRECTORY_SERVICES = new Set(["yurtdisi-calismalar", "multeci-yardimlari"]);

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
    return !HIDDEN_DIRECTORY_SERVICES.has(item.slug) && matchesGroup && matchesQuery;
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
            Tümü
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

      {/* Results Grid (Compact Landscape Card System) */}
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
            Tüm Hizmetleri Göster
          </button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 lg:grid-cols-4">
          {filtered.map((service) => (
            <ServicePortraitCard
              key={service.slug}
              service={service}
              variant="slanted"
              subLabel={service.groupLabel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
