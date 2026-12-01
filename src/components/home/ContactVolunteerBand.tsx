import Link from "next/link";
import { Mail, MapPin, MessageSquareHeart, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export function ContactVolunteerBand() {
  return (
    <section
      id="iletisim"
      className="bg-surface-warm py-14 lg:py-16 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-semibold text-brand-green-text">
                <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                Gönüllülük & İletişim
              </span>
              <h2 className="font-display mt-3 text-[26px] leading-tight font-semibold text-text-primary lg:text-[32px]">
                Sorularınız, Gönüllülük Başvurularınız ve Bağış Teyidi İçin Bize Ulaşın
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                Su kuyusu, kurban, yetim hamiliği veya kurumsal iş birlikleri
                hakkında bilgi almak için dernek merkezimizle iletişime
                geçebilirsiniz.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
                {SITE_CONFIG.contact.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-brand-green-text"
                  >
                    <Phone
                      className="h-4 w-4 text-brand-green-accent"
                      aria-hidden="true"
                    />
                    <span>{phone.display}</span>
                  </a>
                ))}
                <span className="inline-flex items-center gap-1.5">
                  <Mail
                    className="h-4 w-4 text-brand-green-accent"
                    aria-hidden="true"
                  />
                  {SITE_CONFIG.contact.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-4 w-4 text-brand-green-accent"
                    aria-hidden="true"
                  />
                  {SITE_CONFIG.contact.address}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                href="/iletisim"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
              >
                İletişim Formuna Git
              </Link>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border-[1.5px] border-brand-green-accent bg-white px-5 text-sm font-semibold text-brand-green-text transition-colors hover:bg-brand-green-soft"
              >
                Hemen Ara
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
