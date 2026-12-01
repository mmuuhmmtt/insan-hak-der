import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CORPORATE_SUMMARY } from "@/data/homepage";
import { CorporateVideoCard } from "@/components/shared/CorporateVideoCard";

export function CorporateTrustSection() {
  return (
    <section
      id="kurumsal"
      className="border-b border-border-warm bg-surface-warm py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-12">
          <div className="md:col-span-6">
            <CorporateVideoCard
              src={CORPORATE_SUMMARY.videoUrl}
              poster={CORPORATE_SUMMARY.videoPosterUrl}
              title={CORPORATE_SUMMARY.videoTitle}
              durationLabel={CORPORATE_SUMMARY.videoDuration}
            />
          </div>

          <div className="md:col-span-6">
            <span className="inline-flex rounded-full bg-brand-green-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green-text">
              {CORPORATE_SUMMARY.overline}
            </span>
            <h2 className="font-display mt-3 text-[26px] leading-tight font-semibold text-text-primary lg:text-[36px]">
              {CORPORATE_SUMMARY.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              {CORPORATE_SUMMARY.description}
            </p>

            {/* Verified Milestones (No fake 0+ counters) */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CORPORATE_SUMMARY.milestones.map((item) => (
                <div
                  key={item.value}
                  className="rounded-xl border border-border-warm border-t-2 border-t-brand-green-accent bg-white p-4 shadow-2xs transition-shadow hover:shadow-sm"
                >
                  <p className="font-display text-2xl font-bold text-brand-green-text tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-text-secondary">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-medium text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-brand-green-accent"
                  aria-hidden="true"
                />
                Resmi Katılım Bankası Hesapları
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-brand-green-accent"
                  aria-hidden="true"
                />
                Ankara Merkezli Kurumsal Yapı
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/kurumsal/hakkimizda"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-2xs transition-colors hover:bg-brand-green-hover"
              >
                <span>Hakkımızda</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/kurumsal/yonetim-kurulu"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-warm bg-white px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
              >
                <span>Yönetim Kurulu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
