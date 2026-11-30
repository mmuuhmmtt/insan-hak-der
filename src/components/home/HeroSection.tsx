import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";
import { HERO_DATA } from "@/data/homepage";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export function HeroSection() {
  return (
    <section className="border-b border-border-warm bg-surface-warm">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & Primary CTAs */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-red-soft px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-red-text">
              <span
                className="h-2 w-2 rounded-full bg-brand-red"
                aria-hidden="true"
              />
              {HERO_DATA.badge}
            </span>

            <h1 className="font-display mt-5 text-[30px] leading-[1.18] font-bold tracking-[-0.02em] text-text-primary sm:text-[38px] lg:text-[44px]">
              {HERO_DATA.title}
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              {HERO_DATA.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={HERO_DATA.primaryCtaHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-green px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35"
              >
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                <span>{HERO_DATA.primaryCtaLabel}</span>
              </Link>

              <Link
                href={HERO_DATA.secondaryCtaHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-brand-green-accent bg-white px-6 py-3 text-base font-semibold text-brand-green-text transition-colors hover:bg-brand-green-soft focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35"
              >
                <span>{HERO_DATA.secondaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-text-muted sm:text-sm">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-brand-green-accent"
                aria-hidden="true"
              />
              <span>{HERO_DATA.trustCaption}</span>
            </p>
          </div>

          {/* Field Photography Frame */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-md">
              <ResponsiveMedia
                src={HERO_DATA.heroImageUrl}
                alt={HERO_DATA.heroImageAlt}
                aspectClass="aspect-[16/10] lg:aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                objectPositionClass="object-[center_30%]"
                placeholderTitle="İnsan Hak-Der Saha Çalışmaları"
                placeholderTone="warm"
                iconKey="heart-handshake"
                className="rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Thin Urgent Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-xl border border-brand-red/15 bg-brand-red-soft px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-2.5 sm:items-center">
            <span className="mt-0.5 shrink-0 rounded-full bg-brand-red px-2.5 py-0.5 text-[11px] font-bold text-white sm:mt-0">
              ACİL
            </span>
            <p className="text-sm font-medium text-brand-red-text">
              {HERO_DATA.urgentStripText}
            </p>
          </div>
          <Link
            href={HERO_DATA.urgentStripHref}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-brand-red-text underline-offset-4 hover:underline"
          >
            <span>Destek Bilgileri</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
