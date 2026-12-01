import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceCategory } from "@/types/site";
import type { ServiceDetailContent } from "@/data/service-details";
import { SERVICE_QUOTES_BY_SLUG } from "@/data/service-quotes";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { StickyServiceDonationBox } from "@/components/services/StickyServiceDonationBox";
import { ServiceGalleryLightbox } from "@/components/services/ServiceGalleryLightbox";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { CataractComparisonSlider } from "@/components/services/CataractComparisonSlider";
import { SuKuyusuShowcase } from "@/components/services/SuKuyusuShowcase";
import { ServiceSpiritualQuotes } from "@/components/services/ServiceSpiritualQuotes";

interface ServiceDetailTemplateProps {
  service: ServiceCategory;
  detail: ServiceDetailContent;
  relatedServices: ServiceCategory[];
}

export function ServiceDetailTemplate({
  service,
  detail,
  relatedServices,
}: ServiceDetailTemplateProps) {
  const isRed = service.accentTone === "red";
  const spiritualSection = SERVICE_QUOTES_BY_SLUG[service.slug];

  return (
    <div className="bg-background">
      {/* Top Hero Header */}
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[
              { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
              { label: service.title },
            ]}
          />

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isRed
                  ? "bg-brand-red-soft text-brand-red-text"
                  : "bg-brand-green-soft text-brand-green-text"
              }`}
            >
              {isRed ? (
                <span className="h-1.5 w-1.5 rounded-full bg-brand-red" aria-hidden="true" />
              ) : null}
              {service.statusLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-white px-3 py-1 text-xs font-medium text-text-secondary">
              <ServiceIcon iconKey={service.iconKey} className="h-3.5 w-3.5" />
              {service.groupLabel}
            </span>
          </div>

          <h1 className="font-display mt-4 max-w-3xl text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            {service.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {detail.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main 8/4 Modular Body */}
      <section className="py-10 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 8 Columns: Story, Scope, Steps, Gallery, FAQ */}
            <div className="space-y-12 lg:col-span-8">
              {/* Hero Media (or Interactive Cataract Before/After Comparison) */}
              {service.slug === "katarakt-ameliyatlari" ? (
                <CataractComparisonSlider />
              ) : (
                <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-sm">
                  <ResponsiveMedia
                    src={service.temporaryImageUrl}
                    alt={service.imageAlt}
                    aspectClass="aspect-[16/9]"
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    priority
                    placeholderTitle={service.title}
                    placeholderTone={isRed ? "red" : "warm"}
                    iconKey={service.iconKey}
                    className="rounded-xl"
                  />
                </div>
              )}

              {/* Mobile Early Donation Box */}
              <div className="lg:hidden">
                <StickyServiceDonationBox
                  serviceSlug={service.slug}
                  serviceTitle={service.title}
                  accentTone={service.accentTone}
                />
              </div>

              {/* Module 1: Overview & Scopes */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[28px]">
                  Çalışmanın Amacı ve Kapsamı
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-text-secondary">
                  {detail.overviewParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {detail.scopes.map((scope) => (
                    <div
                      key={scope.title}
                      className="rounded-xl border border-border-subtle bg-surface-neutral p-5"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-green-text shadow-2xs">
                        <ServiceIcon iconKey={scope.iconKey} className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-text-primary">
                        {scope.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {scope.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Module 2: Dedicated Water Well Showcase or Generic Process Steps */}
              {service.slug === "su-kuyusu-calismalari" ? (
                <SuKuyusuShowcase />
              ) : (
                <div className="rounded-2xl border border-border-warm bg-surface-warm p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
                    ŞEFFAF SÜREÇ YÖNETİMİ
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-semibold text-text-primary">
                    Nasıl Ulaştırıyoruz?
                  </h2>
                  <div className="mt-6 space-y-4">
                    {detail.steps.map((step) => (
                      <div
                        key={step.step}
                        className="flex items-start gap-4 rounded-xl border border-border-warm bg-white p-4"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green text-xs font-bold text-white tabular-nums">
                          {step.step}
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-text-primary">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Module 2.5: Service-Specific Quran & Hadith Cards */}
              {spiritualSection ? (
                <ServiceSpiritualQuotes section={spiritualSection} />
              ) : null}

              {/* Module 3: Gallery & Lightbox */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[28px]">
                  Sahadan Fotoğraflar
                </h2>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Mevcut çalışmalarımızdan kareler; yeni arşiv fotoğraflarımız da
                  bu modüler galeriye eklenecektir.
                </p>
                <div className="mt-5">
                  <ServiceGalleryLightbox
                    items={detail.gallery}
                    serviceTitle={service.title}
                    iconKey={service.iconKey}
                  />
                </div>
              </div>

              {/* Module 4: Service FAQ */}
              {detail.faqs.length > 0 ? (
                <div>
                  <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-[28px]">
                    Sıkça Sorulan Sorular
                  </h2>
                  <div className="mt-4">
                    <ServiceFaqAccordion items={detail.faqs} />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right 4 Columns: Desktop Sticky Donation Box */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24">
                <StickyServiceDonationBox
                  serviceSlug={service.slug}
                  serviceTitle={service.title}
                  accentTone={service.accentTone}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 ? (
        <section className="border-t border-border-subtle bg-surface-neutral py-12 lg:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                İlgili Diğer Hizmetlerimiz
              </h2>
              <Link
                href="/hizmetlerimiz"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green-text hover:underline underline-offset-4"
              >
                <span>Tüm Hizmetler</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <article
                  key={rel.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <ResponsiveMedia
                    src={rel.temporaryImageUrl}
                    alt={rel.imageAlt}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    placeholderTitle={rel.title}
                    placeholderTone={rel.accentTone}
                    iconKey={rel.iconKey}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold text-brand-green-text">
                      {rel.groupLabel}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold text-text-primary">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm text-text-secondary">
                      {rel.shortSummary}
                    </p>
                    <Link
                      href={`/hizmetlerimiz/${rel.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green-text"
                    >
                      <span>İncele</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
