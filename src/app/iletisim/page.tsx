import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { CopyActionButton } from "@/components/shared/CopyActionButton";
import { SocialIcon, socialColors } from "@/components/shared/SocialIcon";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der) Ankara Genel Merkez adresi (GMK Bulvarı 55/3 Maltepe), telefon, e-posta, konum haritası ve gönüllülük iletişim formu.",
};

const MAP_QUERY = encodeURIComponent("GMK Bulvarı 55/3 Maltepe Ankara");
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export default function IletisimPage() {
  return (
    <div className="bg-surface-neutral">
      {/* Header Banner */}
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "İletişim" }]} />
          <h1 className="font-display mt-5 text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            İletişim ve Gönüllülük
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Yardım faaliyetlerimiz, bağış dekont teyidi, gönüllü başvuruları ve
            kurumsal iş birlikleri için Ankara Genel Merkezimize doğrudan
            ulaşabilirsiniz.
          </p>
        </div>
      </section>

      {/* Contact Channels Grid */}
      <section className="pt-10 lg:pt-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Phone */}
            <article className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-text">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-3.5 text-sm font-bold uppercase tracking-wider text-text-muted">
                  Telefonlar
                </h2>
                <div className="mt-2 space-y-2.5">
                  {SITE_CONFIG.contact.phones.map((phone) => (
                    <div
                      key={phone.href}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-warm px-2.5 py-1.5"
                    >
                      <a
                        href={phone.href}
                        className="font-display text-base font-bold whitespace-nowrap text-text-primary transition-colors hover:text-brand-green-text tabular-nums"
                      >
                        {phone.display}
                      </a>
                      <CopyActionButton
                        valueToCopy={phone.display}
                        defaultLabel="Kopyala"
                        copiedLabel="Alındı"
                        announcementText={`${phone.display} numarası panoya kopyalandı`}
                        variant="subtle"
                        className="min-h-[32px] px-2.5 py-1 text-xs"
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-text-secondary">
                  Bilgi ve bağış teyidi hatları
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-brand-green px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-green-hover"
                >
                  Sabit Hat Ara
                </a>
                <a
                  href={SITE_CONFIG.contact.secondaryPhoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-brand-green-accent/40 bg-brand-green-soft px-3.5 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white"
                >
                  Mobil Hat Ara
                </a>
              </div>
            </article>

            {/* Email */}
            <article className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-text">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-3.5 text-sm font-bold uppercase tracking-wider text-text-muted">
                  E-posta
                </h2>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="mt-1.5 block break-all text-base font-bold text-text-primary transition-colors hover:text-brand-green-text"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                <p className="mt-1 text-xs text-text-secondary">
                  Dekont, teklif ve kurumsal iletişim
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-brand-green-soft px-3.5 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white"
                >
                  E-posta Yaz
                </a>
                <CopyActionButton
                  valueToCopy={SITE_CONFIG.contact.email}
                  defaultLabel="Kopyala"
                  copiedLabel="Kopyalandı"
                  announcementText="E-posta adresi panoya kopyalandı"
                  variant="subtle"
                  className="px-3 text-xs"
                />
              </div>
            </article>

            {/* Address */}
            <article className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red-soft text-brand-red-text">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-3.5 text-sm font-bold uppercase tracking-wider text-text-muted">
                  Genel Merkez
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed font-semibold text-text-primary">
                  {SITE_CONFIG.contact.address}
                </p>
                <p className="mt-1 text-xs text-text-secondary">
                  Ziyaret ve elden evrak teslimi
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-brand-green-soft px-3.5 text-xs font-semibold text-brand-green-text transition-colors hover:bg-brand-green hover:text-white"
                >
                  <span>Yol Tarifi</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <CopyActionButton
                  valueToCopy={SITE_CONFIG.contact.address}
                  defaultLabel="Kopyala"
                  copiedLabel="Kopyalandı"
                  announcementText="Dernek adresi panoya kopyalandı"
                  variant="subtle"
                  className="px-3 text-xs"
                />
              </div>
            </article>

            {/* Social Media */}
            <article className="rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-text">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-3.5 text-sm font-bold uppercase tracking-wider text-text-muted">
                  Sosyal Medya
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-text-primary">
                  Resmi Hesaplarımız
                </p>
                <p className="mt-1 text-xs text-text-secondary">
                  Saha paylaşımları ve duyurular
                </p>
              </div>
              <div className="mt-4 grid w-fit grid-cols-2 gap-2">
                {SITE_CONFIG.social.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className={`inline-flex size-11 items-center justify-center rounded-full text-white transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green [&>svg]:size-5 ${socialColors[item.key]}`}
                  >
                    <SocialIcon socialKey={item.key} />
                  </a>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Main Form + Map Grid */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <ContactPageClient />
            </div>

            {/* Right: Map & Quick Donation Link */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs">
                <div className="border-b border-border-subtle px-5 py-4">
                  <h2 className="font-display text-lg font-semibold text-text-primary">
                    Konum ve Ulaşım
                  </h2>
                  <p className="mt-0.5 text-xs text-text-secondary sm:text-sm">
                    {SITE_CONFIG.contact.address}
                  </p>
                </div>

                <div className="relative aspect-[4/3] w-full bg-surface-warm">
                  <iframe
                    src={MAP_EMBED_URL}
                    title="İnsan Hak-Der Genel Merkez Konum Haritası"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-warm px-5 py-3.5">
                  <span className="text-xs font-medium text-text-secondary">
                    Maltepe / Çankaya — Ankara
                  </span>
                  <a
                    href={MAP_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green-text hover:underline"
                  >
                    <span>Google Haritalar&apos;da Aç</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-xs">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-text">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-text-primary">
                      IBAN ve Bağış Desteği
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      Resmi katılım bankası IBAN numaralarımıza doğrudan ulaşmak
                      veya bağış kodlarını kopyalamak için Bağış Yap sayfasını
                      kullanabilirsiniz.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <Link
                        href="/bagis-yap#hesap-numaralari"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-green-hover sm:text-sm"
                      >
                        <span>IBAN Hesapları</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/bagis-yap"
                        className="inline-flex min-h-[42px] items-center rounded-lg border border-border-subtle px-4 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-neutral sm:text-sm"
                      >
                        Bağış Sayfası
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
