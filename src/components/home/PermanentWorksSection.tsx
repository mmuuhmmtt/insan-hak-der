import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PERMANENT_WORKS } from "@/data/homepage";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export function PermanentWorksSection() {
  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              KALICI ESERLERİMİZ
            </p>
            <h2 className="font-display mt-1.5 text-[26px] leading-tight font-semibold text-text-primary lg:text-[34px]">
              Kalıcı Eserler ve Sürekli Destekler
            </h2>
          </div>
          <Link
            href="/hizmetlerimiz/su-kuyusu-calismalari"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green-text underline-offset-4 hover:underline"
          >
            <span>Su Kuyusu ve İmar Çalışmaları</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PERMANENT_WORKS.map((work) => {
            const badgeStyle =
              work.statusTone === "amber"
                ? "bg-[#FEF3C7] text-[#8A4B08]"
                : work.statusTone === "done"
                ? "bg-[#E6F0EA] text-[#244230]"
                : "bg-brand-green-soft text-brand-green-text";

            return (
              <article
                key={work.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <ResponsiveMedia
                  src={work.temporaryImageUrl}
                  alt={work.imageAlt}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  placeholderTitle={work.title}
                  placeholderTone="warm"
                  iconKey="droplet"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle}`}
                    >
                      {work.statusText}
                    </span>
                    <span className="text-xs font-medium text-text-muted">
                      {work.region}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-text-primary">
                    {work.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                    {work.summary}
                  </p>

                  <p className="mt-4 rounded-lg bg-surface-warm-alt px-3.5 py-2.5 text-xs font-medium text-text-secondary">
                    {work.detailNote}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/hizmetlerimiz/${work.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-subtle px-4 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
                    >
                      Detayları İncele
                    </Link>
                    <Link
                      href={`/bagis-yap?tur=${work.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
                    >
                      IBAN ile Destek Ol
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
