import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  HandCoins,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { DONATION_FAQS } from "@/data/bank-accounts";
import { SITE_CONFIG } from "@/data/site-config";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { CopyActionButton } from "@/components/shared/CopyActionButton";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { DonationPageClient } from "@/components/donation/DonationPageClient";

export const metadata: Metadata = {
  title: "Bağış Yap",
  description:
    "İnsan Hak-Der resmi katılım bankası IBAN hesapları (Vakıf Katılım, Albaraka Türk, Kuveyt Türk), EFT/havale açıklama kodları ve elden/iletişim yoluyla bağış bilgileri.",
};

const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "GMK Bulvarı 55/3 Maltepe Ankara"
)}`;

function DonationClientFallback() {
  return (
    <div className="space-y-6">
      <div className="h-24 animate-pulse rounded-2xl border border-border-warm bg-white" />
      <div className="h-56 animate-pulse rounded-2xl border border-border-warm bg-white" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="h-96 animate-pulse rounded-2xl border border-border-warm bg-white" />
        <div className="h-96 animate-pulse rounded-2xl border border-border-warm bg-white" />
        <div className="h-96 animate-pulse rounded-2xl border border-border-warm bg-white" />
      </div>
    </div>
  );
}

export default function BagisYapPage() {
  return (
    <div className="bg-surface-neutral">
      {/* Header Banner */}
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "Bağış Yap" }]} />
          <h1 className="font-display mt-5 text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            Bağış Yap
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Yardımlarınızı resmi katılım bankası IBAN hesaplarımıza EFT/havale
            yoluyla veya dernek merkezimizle iletişime geçerek elden güvenle
            ulaştırabilirsiniz.
          </p>
        </div>
      </section>

      {/* Main Donation Flow: Policy + Purpose Code + 3 Bank Cards */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<DonationClientFallback />}>
            <DonationPageClient />
          </Suspense>
        </div>
      </section>

      {/* In-Person & Contact Donation Section */}
      <section
        id="elden-bagis"
        className="border-t border-border-warm bg-white py-12 lg:py-16 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border-warm bg-surface-warm p-6 shadow-xs sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-semibold text-brand-green-text">
                  <HandCoins className="h-3.5 w-3.5" aria-hidden="true" />
                  Elden ve İletişim Yoluyla Bağış
                </span>
                <h2 className="font-display mt-3 text-[26px] leading-tight font-semibold text-text-primary sm:text-[30px]">
                  Merkezimize Ulaşarak Elden Destek Olun
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  Elden bağış teslimi, makbuz/dekont teyidi veya bağışınızla
                  ilgili detaylı bilgi almak için telefonla ya da Ankara Genel
                  Merkezimize gelerek bizimle doğrudan görüşebilirsiniz.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Hemen Ara</span>
                  </a>
                  <Link
                    href="/iletisim"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border-warm bg-white px-5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
                  >
                    <span>İletişim Sayfası</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {/* Address Card */}
                <div className="flex flex-col justify-between rounded-xl border border-border-warm bg-white p-5 sm:col-span-2">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-soft text-brand-red-text">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Genel Merkez Adresi (Elden Bağış)
                      </p>
                      <p className="mt-1 text-base font-semibold text-text-primary">
                        {SITE_CONFIG.contact.address}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={MAP_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-brand-green-soft px-4 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white"
                    >
                      <span>Yol Tarifi Al</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <CopyActionButton
                      valueToCopy={SITE_CONFIG.contact.address}
                      defaultLabel="Adresi Kopyala"
                      copiedLabel="Adres Kopyalandı"
                      announcementText="Dernek adresi panoya kopyalandı"
                      variant="subtle"
                      className="min-h-[42px] px-3.5 text-xs"
                    />
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex flex-col justify-between rounded-xl border border-border-warm bg-white p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-text-muted">
                      <Phone className="h-3.5 w-3.5 text-brand-green-accent" aria-hidden="true" />
                      Telefonlar
                    </span>
                    <div className="mt-2 space-y-2">
                      {SITE_CONFIG.contact.phones.map((phone) => (
                        <div
                          key={phone.href}
                          className="flex items-center justify-between gap-2"
                        >
                          <a
                            href={phone.href}
                            className="font-display text-base font-bold text-text-primary hover:text-brand-green-text tabular-nums sm:text-lg"
                          >
                            {phone.display}
                          </a>
                          <CopyActionButton
                            valueToCopy={phone.display}
                            defaultLabel="Kopyala"
                            copiedLabel="Alındı"
                            announcementText={`${phone.display} numarası panoya kopyalandı`}
                            variant="subtle"
                            className="min-h-[34px] px-2.5 py-1 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex flex-col justify-between rounded-xl border border-border-warm bg-white p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-text-muted">
                      <Mail className="h-3.5 w-3.5 text-brand-green-accent" aria-hidden="true" />
                      E-posta (Dekont & Teyit)
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-1.5 block break-all text-sm font-bold text-text-primary hover:text-brand-green-text sm:text-base"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                  <div className="mt-4">
                    <CopyActionButton
                      valueToCopy={SITE_CONFIG.contact.email}
                      defaultLabel="E-postayı Kopyala"
                      copiedLabel="Kopyalandı"
                      announcementText="E-posta adresi panoya kopyalandı"
                      variant="subtle"
                      className="w-full min-h-[40px] text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation FAQs */}
      <section className="border-t border-border-subtle bg-surface-neutral py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
                BAĞIŞ REHBERİ
              </p>
              <h2 className="font-display mt-1.5 text-[26px] font-semibold text-text-primary sm:text-[32px]">
                Sıkça Sorulan Sorular
              </h2>
            </div>

            <div className="mt-7">
              <ServiceFaqAccordion items={DONATION_FAQS} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
