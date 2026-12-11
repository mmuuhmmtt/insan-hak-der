import { Suspense } from "react";
import { cacheLife } from "next/cache";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SERVICE_DETAILS_BY_SLUG } from "@/data/service-details";
import { getServiceFieldCover, getServiceFieldMedia } from "@/data/field-media";
import { getManagedCover, getManagedContent } from "@/data/cms-field-photos";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_CATEGORIES.find((item) => item.slug === slug);
  if (!service) {
    return { title: "Hizmet Bulunamadı" };
  }

  return {
    title: service.title,
    description: service.shortSummary,
  };
}

function ServiceDetailFallback() {
  return (
    <div className="bg-background">
      <div className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-40 animate-pulse rounded bg-border-warm/60" />
          <div className="h-10 w-2/3 animate-pulse rounded-lg bg-border-warm/60" />
          <div className="h-5 w-1/2 animate-pulse rounded bg-border-warm/50" />
        </div>
      </div>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
        <div className="space-y-6 lg:col-span-8">
          <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-surface-neutral" />
          <div className="h-32 w-full animate-pulse rounded-xl bg-surface-neutral" />
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <div className="h-96 animate-pulse rounded-2xl border border-border-warm bg-white" />
        </div>
      </div>
    </div>
  );
}

async function HizmetDetayContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderServiceDetail(slug);
}

async function renderServiceDetail(slug: string) {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 86400 });
  const service = SERVICE_CATEGORIES.find((item) => item.slug === slug);
  const detail = SERVICE_DETAILS_BY_SLUG[slug];

  if (!service || !detail) {
    notFound();
  }

  const relatedServices = detail.relatedSlugs
    .map((relSlug) => SERVICE_CATEGORIES.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const fieldMedia = getServiceFieldMedia(service);
  const preferredCoverFile = fieldMedia.firstListedPhotoFile ?? service.preferredFieldCoverFile;
  const managedPhotos = (await getManagedContent())?.photos[slug];
  const fieldCover = managedPhotos
    ? getManagedCover(managedPhotos)
    : await getServiceFieldCover(fieldMedia.photos, preferredCoverFile);

  return (
    <ServiceDetailTemplate
      service={service}
      detail={detail}
      fieldMedia={managedPhotos ? { ...fieldMedia, photos: managedPhotos } : fieldMedia}
      fieldCover={fieldCover}
      relatedServices={relatedServices}
    />
  );
}

export default function HizmetDetayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <HizmetDetayContent params={params} />
    </Suspense>
  );
}
