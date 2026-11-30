import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SERVICE_DETAILS_BY_SLUG } from "@/data/service-details";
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

export default async function HizmetDetayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_CATEGORIES.find((item) => item.slug === slug);
  const detail = SERVICE_DETAILS_BY_SLUG[slug];

  if (!service || !detail) {
    notFound();
  }

  const relatedServices = detail.relatedSlugs
    .map((relSlug) => SERVICE_CATEGORIES.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <ServiceDetailTemplate
      service={service}
      detail={detail}
      relatedServices={relatedServices}
    />
  );
}
