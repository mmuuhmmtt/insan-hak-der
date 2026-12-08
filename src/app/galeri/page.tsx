import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { GalleryPageClient } from "@/components/gallery/GalleryPageClient";
import { getGalleryFieldMedia } from "@/data/field-media";
import { getManagedContent } from "@/data/cms-field-photos";

async function GalleryContent() {
  return <GalleryPageClient {...getGalleryFieldMedia((await getManagedContent())?.photos)} />;
}

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "İnsan Hak-Der saha faaliyetlerinden fotoğraf galerisi, su kuyusu açılışları, Filistin ve Gazze yardımları ile video kayıtları.",
};

export default function GaleriPage() {
  return (
    <div className="bg-surface-neutral">
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "Galeri" }]} />
          <h1 className="font-display mt-5 text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            Fotoğraf ve Video Galerisi
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Yurt içi ve yurt dışındaki saha çalışmalarımızdan kareler, kalıcı eser
            açılışları ve medya kayıtlarımız.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<p role="status">Galeri yükleniyor…</p>}>
            <GalleryContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
