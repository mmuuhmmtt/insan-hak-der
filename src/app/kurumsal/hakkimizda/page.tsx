import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import { CORPORATE_ABOUT } from "@/data/corporate";
import { CORPORATE_SUMMARY } from "@/data/homepage";
import { SITE_CONFIG } from "@/data/site-config";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "1993 Ankara gönüllü başlangıcından 2006 resmi kuruluşuna İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der) tarihçesi, misyonu, vizyonu ve ilkeleri.",
};

export default function HakkimizdaPage() {
  return (
    <div className="bg-background">
      {/* Header Banner */}
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "Kurumsal" }, { label: "Hakkımızda" }]}
          />
          <h1 className="font-display mt-5 max-w-3xl text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[44px]">
            {CORPORATE_ABOUT.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {CORPORATE_ABOUT.lead}
          </p>
        </div>
      </section>

      {/* Story + Photo Split */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-sm">
                <ResponsiveMedia
                  src={CORPORATE_SUMMARY.imageUrl}
                  alt={CORPORATE_SUMMARY.imageAlt}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholderTitle="İnsan Hak-Der Tarihçesi"
                  placeholderTone="green"
                  iconKey="shield-heart"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="inline-block overflow-hidden rounded-xl border border-border-warm bg-white px-4 py-2.5 shadow-2xs">
                <Image
                  src={SITE_CONFIG.bannerLogoUrl}
                  alt="İnsan Hakları ve Hizmet Derneği Kurumsal Logosu"
                  width={717}
                  height={195}
                  className="h-auto w-full max-w-[320px] object-contain"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
                KURUMSAL KİMLİK VE KÖKLÜ GEÇMİŞ
              </p>
              <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[30px]">
                Kuruluş Hikâyemiz ve Değerlerimiz
              </h2>
              {CORPORATE_ABOUT.storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Principles */}
      <section className="border-y border-border-subtle bg-surface-neutral py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs">
              <span className="inline-flex rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text">
                MİSYONUMUZ
              </span>
              <h2 className="font-display mt-3 text-xl font-semibold text-text-primary">
                Hak Temelli İnsani Hizmet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {CORPORATE_ABOUT.mission}
              </p>
            </article>

            <article className="rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs">
              <span className="inline-flex rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text">
                VİZYONUMUZ
              </span>
              <h2 className="font-display mt-3 text-xl font-semibold text-text-primary">
                Kalıcı Eserlerle Güçlü Yarınlar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {CORPORATE_ABOUT.vision}
              </p>
            </article>

            <article className="rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs">
              <span className="inline-flex rounded-full bg-brand-red-soft px-3 py-1 text-xs font-bold text-brand-red-text">
                İLKELERİMİZ
              </span>
              <h2 className="font-display mt-3 text-xl font-semibold text-text-primary">
                Güven ve Emanet Bilinci
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
                {CORPORATE_ABOUT.principles.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface-warm py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              ZAMAN ÇİZELGESİ
            </p>
            <h2 className="font-display mt-1.5 text-[26px] font-semibold text-text-primary sm:text-[32px]">
              1993&apos;ten Günümüze Kilometre Taşları
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 border-l-2 border-brand-green-accent/40 pl-5 md:grid-cols-2 md:border-l-0 md:pl-0 lg:grid-cols-4">
            {CORPORATE_ABOUT.timeline.map((milestone) => (
              <div
                key={milestone.year}
                className="relative rounded-2xl border border-border-warm bg-white p-6 shadow-2xs"
              >
                <span className="font-display inline-block rounded-full bg-brand-green-soft px-3 py-1 text-sm font-bold text-brand-green-text tabular-nums">
                  {milestone.year}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-text-primary">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-warm bg-white p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="h-6 w-6 shrink-0 text-brand-green-accent"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-text-secondary">
                Dernek yönetim kadromuzu tanıyabilir veya resmi IBAN hesaplarımızla
                çalışmalarımıza destek olabilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/kurumsal/yonetim-kurulu"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle px-4 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
              >
                <span>Yönetim Kurulu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/bagis-yap"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>Bağış Yap (IBAN)</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
