import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { getManagedContent } from "@/data/cms-field-photos";

async function ManagedBlogList() {
  return <BlogListClient posts={(await getManagedContent())?.blog} />;
}

export const metadata: Metadata = {
  title: "Blog ve Haberler",
  description:
    "İnsan Hak-Der saha haberleri, insani diplomasi ziyaretleri, basın açıklamaları ve güncel duyurular.",
};

export default function BlogPage() {
  return (
    <div className="bg-surface-neutral">
      <section className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "Blog" }]} />
          <h1 className="font-display mt-5 text-[30px] leading-tight font-bold text-text-primary sm:text-[38px] lg:text-[42px]">
            Haberler ve Blog
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Sahadan güncel yardım raporları, insani diplomasi temaslarımız ve
            basındaki yansımalarımız.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<p role="status">Yazılar yükleniyor…</p>}><ManagedBlogList /></Suspense>
        </div>
      </section>
    </div>
  );
}
