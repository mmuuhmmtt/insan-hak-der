import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

const URGENT_SLUGS = [
  "filistin-ve-gazze-yardimlari",
  "acil-yardim-calismalari",
  "multeci-yardimlari",
];

export function UrgentCampaignsSection() {
  const urgentItems = URGENT_SLUGS.map((slug) =>
    SERVICE_CATEGORIES.find((item) => item.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-red-text">
              ÖNCELİKLİ ÇAĞRILAR
            </p>
            <h2 className="font-display mt-1.5 text-[26px] leading-tight font-semibold text-text-primary lg:text-[34px]">
              Acil Destek Bekleyen Çalışmalarımız
            </h2>
          </div>
          <Link
            href="/hizmetlerimiz"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green-text hover:underline underline-offset-4"
          >
            <span>Tüm Çalışmaları İncele</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {urgentItems.map((item) => {
            const isRed = item.accentTone === "red";
            return (
              <article
                key={item.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`h-[3px] w-full ${
                    isRed ? "bg-brand-red" : "bg-brand-green"
                  }`}
                />
                <ResponsiveMedia
                  src={item.temporaryImageUrl}
                  alt={item.imageAlt}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  placeholderTitle={item.title}
                  placeholderTone={item.accentTone}
                  iconKey={item.iconKey}
                  className="group-hover:[&_img]:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      isRed
                        ? "bg-brand-red-soft text-brand-red-text"
                        : "bg-brand-green-soft text-brand-green-text"
                    }`}
                  >
                    {isRed ? (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-brand-red"
                        aria-hidden="true"
                      />
                    ) : null}
                    {item.statusLabel}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                    {item.shortSummary}
                  </p>

                  <div className="mt-5 flex items-center gap-3 pt-2">
                    <Link
                      href={`/bagis-yap?tur=${item.slug}`}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg px-4 text-sm font-semibold text-white transition-colors ${
                        isRed
                          ? "bg-brand-red hover:bg-brand-red-hover"
                          : "bg-brand-green hover:bg-brand-green-hover"
                      }`}
                    >
                      {isRed ? "Acil Destek Ol" : "Destek Ol"}
                    </Link>
                    <Link
                      href={`/hizmetlerimiz/${item.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-subtle px-4 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
                    >
                      İncele
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
