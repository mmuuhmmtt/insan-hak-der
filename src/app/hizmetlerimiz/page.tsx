import type { Metadata } from "next";
import { SERVICE_CATEGORIES } from "@/data/services";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ServicesDirectoryClient } from "@/components/services/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Acil yardım, Filistin ve Gazze, su kuyusu, yetim hamiliği, yetimhane ve medrese imarı, keçi projesi, katarakt ve insani diplomasi dahil 19 hizmet alanımız.",
};

export default function HizmetlerimizPage() {
  return (
    <div className="bg-surface-neutral">
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "Hizmetlerimiz" }]} />
          <h1 className="font-display mt-5 text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            Hizmetlerimiz ({SERVICE_CATEGORIES.length} Çalışma Alanı)
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Acil kriz müdahalelerinden kalıcı eser ve imar projelerine, eğitim ve
            sağlıktan insani diplomasiye kadar tüm faaliyet alanlarımızı grup
            filtreleri veya arama ile inceleyebilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <ServicesDirectoryClient />
        </div>
      </section>
    </div>
  );
}
