import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, UserCheck } from "lucide-react";
import { BOARD_MEMBERS } from "@/data/corporate";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export const metadata: Metadata = {
  title: "Yönetim Kurulu",
  description:
    "İnsan Hakları ve Hizmet Derneği (İnsan Hak-Der) Yönetim Kurulu Başkanı ve üyeleri.",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function YonetimKuruluPage() {
  const president = BOARD_MEMBERS.find((m) => m.isPresident);
  const otherMembers = BOARD_MEMBERS.filter((m) => !m.isPresident);

  return (
    <div className="bg-background">
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "Kurumsal" }, { label: "Yönetim Kurulu" }]}
          />
          <h1 className="font-display mt-5 text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            Yönetim Kurulu
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            İnsan Hakları ve Hizmet Derneği çalışmalarını emanet bilinci ve
            şeffaf yönetim sorumluluğuyla yürüten yönetim kurulu kadromuz.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* President Spotlight */}
          {president ? (
            <article className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border-warm bg-surface-warm shadow-xs md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-3">
                {president.photoUrl ? (
                  <ResponsiveMedia
                    src={president.photoUrl}
                    alt={`${president.fullName}, İnsan Hak-Der ${president.roleTitle}`}
                    aspectClass="aspect-[3/4]"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    objectPositionClass="object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center bg-brand-green-soft p-6 text-brand-green-text md:aspect-[3/4]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-green-accent/30 bg-white text-2xl font-bold shadow-xs">
                      {getInitials(president.fullName)}
                    </div>
                    <span className="mt-3 text-xs font-medium opacity-80">
                      Portre güncellenecektir
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-8 lg:col-span-9">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-white">
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {president.roleTitle}
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-text-primary sm:text-3xl">
                  {president.fullName}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
                  {president.bio}
                </p>
              </div>
            </article>
          ) : null}

          {/* Other Board Members Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {otherMembers.map((member) => (
              <article
                key={member.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-2xs transition-shadow hover:shadow-md"
              >
                {member.photoUrl ? (
                  <ResponsiveMedia
                    src={member.photoUrl}
                    alt={`${member.fullName}, İnsan Hak-Der ${member.roleTitle}`}
                    aspectClass="aspect-[3/4]"
                    sizes="(max-width: 640px) 100vw, 25vw"
                    objectPositionClass="object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-border-subtle bg-surface-neutral p-6 text-brand-green-text">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border-warm bg-white text-lg font-bold shadow-2xs">
                      {getInitials(member.fullName)}
                    </div>
                    <span className="mt-2.5 text-[11px] font-medium text-text-muted">
                      Portre alanı
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-bold uppercase tracking-wide text-brand-green-text">
                    {member.roleTitle}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-text-primary">
                    {member.fullName}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface-neutral p-6">
            <div>
              <h2 className="font-display text-xl font-semibold text-text-primary">
                Kurumsal Yapımız ve Çalışmalarımız
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                1993&apos;ten bugüne uzanan tarihçemizi ve tüm hizmet alanlarımızı
                inceleyebilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/kurumsal/hakkimizda"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-white px-4 text-sm font-semibold text-text-primary hover:bg-surface-warm"
              >
                <span>Hakkımızda</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#hizmetlerimiz"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white hover:bg-brand-green-hover"
              >
                <span>Tüm Hizmet Alanlarımız</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
