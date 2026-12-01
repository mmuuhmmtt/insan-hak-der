import type { Metadata } from "next";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ServicesDirectoryClient } from "@/components/services/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Acil yardım, Filistin ve Gazze, su kuyusu, yetim hamiliği, yetimhane ve medrese imarı, keçi projesi, katarakt ve insani diplomasi dahil tüm hizmet alanlarımız.",
};

export default function HizmetlerimizPage() {
  return (
    <div className="bg-surface-neutral">
      <section className="border-b border-border-warm bg-surface-warm py-7 lg:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "Hizmetlerimiz" }]} />
          <h1 className="font-display mt-4 text-[28px] leading-tight font-bold text-text-primary sm:text-[34px] lg:text-[38px]">
            Hizmetlerimiz
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Acil kriz müdahalelerinden kalıcı eser ve imar projelerine, eğitim ve
            sağlıktan insani diplomasiye kadar tüm faaliyet alanlarımızı grup
            filtreleri veya arama ile inceleyebilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-7 lg:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <ServicesDirectoryClient />
        </div>
      </section>
    </div>
  );
}
