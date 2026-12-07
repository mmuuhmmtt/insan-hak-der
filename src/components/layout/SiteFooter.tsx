"use client";

import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon, socialColors } from "@/components/shared/SocialIcon";
import { SITE_CONFIG } from "@/data/site-config";
import { SERVICE_CATEGORIES } from "@/data/services";

export function SiteFooter() {
  const pathname = usePathname();
  const featuredServices = SERVICE_CATEGORIES.slice(0, 7);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      scrollToTop();
    }
  }

  return (
    <footer className="bg-surface-footer text-white pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="mx-auto max-w-[1280px] px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <Link
              href="/"
              onClick={handleLogoClick}
              className="inline-block overflow-hidden rounded-xl bg-white px-4 py-3 shadow-sm"
            >
              <Image
                src={SITE_CONFIG.bannerLogoUrl}
                alt="İnsan Hak Der — İnsan Hakları ve Hizmet Derneği Logosu"
                width={717}
                height={195}
                className="h-auto w-full max-w-[360px] object-contain"
              />
            </Link>
            <p className="mt-3 font-display text-lg font-bold tracking-tight text-white">
              İnsan Hak-Der
            </p>
            <p className="mt-0.5 text-xs font-medium text-emerald-300">
              {SITE_CONFIG.fullName}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              {SITE_CONFIG.slogan}. Yurt içi ve yurt dışında insani yardım,
              kalıcı eserler ve hak savunuculuğu çalışmalarımızı şeffaf biçimde
              sürdürüyoruz.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 [&>svg]:size-[18px] ${socialColors[item.key]}`}
                >
                  <SocialIcon socialKey={item.key} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Hizmetlerimiz
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {featuredServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetlerimiz/${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#hizmetlerimiz"
                  className="font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                >
                  Tüm Hizmet Alanları →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate & Donation */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Kurumsal & Bağış
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link
                  href="/kurumsal/hakkimizda"
                  className="transition-colors hover:text-white"
                >
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link
                  href="/kurumsal/yonetim-kurulu"
                  className="transition-colors hover:text-white"
                >
                  Yönetim Kurulu
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className="transition-colors hover:text-white"
                >
                  Fotoğraf ve Video Galeri
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:text-white"
                >
                  Haberler ve Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/bagis-yap"
                  className="font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                >
                  Resmi IBAN Hesaplarımız
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              İletişim
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              {SITE_CONFIG.contact.phones.map((phone) => (
                <li key={phone.href} className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <a
                    href={phone.href}
                    className="tabular-nums transition-colors hover:text-white"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-neutral-300">
              Derneğimiz kredi kartı veya POS kullanmamaktadır; bağışlar yalnızca
              resmi dernek IBAN hesaplarına alınır.
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-400">
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.fullName} (insanhakder.org). Tüm Hakları Saklıdır.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-300">
            <Link href="/iletisim" className="hover:text-white">
              İletişim
            </Link>
            <Link href="/kurumsal/hakkimizda" className="hover:text-white">
              Hakkımızda
            </Link>
            <Link href="/bagis-yap" className="hover:text-white">
              Bağış Yap
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Sayfanın yukarısına dön"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-brand-green cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
