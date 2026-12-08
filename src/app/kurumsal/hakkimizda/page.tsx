import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { BOARD_MEMBERS, CORPORATE_ABOUT } from "@/data/corporate";
import { CORPORATE_SUMMARY } from "@/data/homepage";
import { SITE_CONFIG } from "@/data/site-config";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { CorporateVideoCard } from "@/components/shared/CorporateVideoCard";
import { AudioNarrativeCard } from "@/components/shared/AudioNarrativeCard";
import { getManagedContent } from "@/data/cms-field-photos";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "1993 Ankara gönüllü başlangıcından 2006 resmi kuruluşuna İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der) tarihçesi, misyonu, vizyonu ve ilkeleri.",
};

export default function HakkimizdaPage() {
  return <Suspense fallback={<p role="status">Sayfa yükleniyor…</p>}><AboutContent /></Suspense>;
}

async function AboutContent() {
  const about = (await getManagedContent())?.about;
  const video = about?.video ?? CORPORATE_SUMMARY.videoUrl;
  const story = about ? about.story.split(/\n\s*\n/).filter(Boolean) : CORPORATE_ABOUT.storyParagraphs;
  const president = BOARD_MEMBERS.find((member) => member.isPresident);

  return (
    <div className="bg-background">
      {/* Header Banner */}
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "Kurumsal" }, { label: "Hakkımızda" }]}
          />
          <h1 className="font-display mt-5 max-w-3xl text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[44px]">
            {about?.title ?? CORPORATE_ABOUT.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {about?.lead ?? CORPORATE_ABOUT.lead}
          </p>
        </div>
      </section>

      {/* Corporate Video -> Audio -> Story (Natural Vertical Flow) */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:space-y-8 lg:px-8">
          {/* 1. Video */}
          <CorporateVideoCard
            src={video}
            poster={CORPORATE_SUMMARY.videoPosterUrl}
            title={CORPORATE_SUMMARY.videoTitle}
            durationLabel={video === CORPORATE_SUMMARY.videoUrl ? CORPORATE_SUMMARY.videoDuration : ""}
          />

          {/* 2. Audio Narrative */}
          <AudioNarrativeCard
            src="/audio/kurumsal-tarihce.mp3"
            title="Kurumsal Tarihçemizi Dinleyin"
            subtitle="1993 Ankara başlangıcından bugüne İnsan Hak-Der yolculuğumuz, ilkelerimiz ve çalışma alanlarımız."
            badgeLabel="Sesli Tarihçe"
            durationFallback="02:13"
          />

          {/* 3. Founding Story & Values Text */}
          <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-xs sm:p-8 lg:p-10">
            <div className="flex flex-col gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex rounded-full bg-brand-green-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green-text">
                  KURUMSAL KİMLİK VE KÖKLÜ GEÇMİŞ
                </span>
                <h2 className="font-display mt-3 text-2xl font-semibold text-text-primary sm:text-[30px]">
                  Kuruluş Hikâyemiz ve Değerlerimiz
                </h2>
              </div>

              <div className="inline-block shrink-0 overflow-hidden rounded-xl border border-border-warm bg-surface-warm px-3.5 py-2 shadow-2xs">
                <Image
                  src={SITE_CONFIG.bannerLogoUrl}
                  alt="İnsan Hakları ve Hizmet Derneği Kurumsal Logosu"
                  width={717}
                  height={195}
                  sizes="190px"
                  loading="eager"
                  className="h-auto w-full max-w-[190px] object-contain"
                />
              </div>
            </div>

            <div className="mt-6 space-y-4 border-l-2 border-brand-green-accent/35 pl-4 sm:pl-6">
              {story.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-[1.8] text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text tabular-nums">
                  1993 Başlangıç
                </span>
                <span className="rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text tabular-nums">
                  2006 Resmi Kuruluş
                </span>
                <span className="rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text tabular-nums">
                  2021 İnsan Hak-Der
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/kurumsal/yonetim-kurulu"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-warm bg-surface-warm px-4 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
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

          {president?.photoUrl ? (
            <article className="flex flex-col gap-5 rounded-2xl border border-border-warm bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
              <Image
                src={president.photoUrl}
                alt={president.fullName}
                width={606}
                height={596}
                sizes="(max-width: 639px) 144px, 176px"
                className="aspect-square h-auto w-36 shrink-0 rounded-xl object-cover sm:w-44"
              />
              <div>
                <p className="text-sm font-semibold text-brand-green-text">{president.roleTitle}</p>
                <h2 className="font-display mt-1 text-2xl font-semibold text-text-primary">
                  {president.fullName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {president.bio}
                </p>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      {/* Mission, Vision, Principles */}
      <section className="border-y border-border-subtle bg-surface-neutral py-12 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="rounded-2xl border border-border-subtle border-t-4 border-t-brand-green bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text">
                  MİSYONUMUZ
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-text">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h2 className="font-display mt-3 text-xl font-semibold text-text-primary">
                Hak Temelli İnsani Hizmet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {CORPORATE_ABOUT.mission}
              </p>
            </article>

            <article className="rounded-2xl border border-border-subtle border-t-4 border-t-brand-green-accent bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green-text">
                  VİZYONUMUZ
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-text">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h2 className="font-display mt-3 text-xl font-semibold text-text-primary">
                Kalıcı Eserlerle Güçlü Yarınlar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {CORPORATE_ABOUT.vision}
              </p>
            </article>

            <article className="rounded-2xl border border-border-subtle border-t-4 border-t-brand-red bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-brand-red-soft px-3 py-1 text-xs font-bold text-brand-red-text">
                  İLKELERİMİZ
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red-soft text-brand-red-text">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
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
