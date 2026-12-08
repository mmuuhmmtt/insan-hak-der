import { Suspense } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesShowcaseSection } from "@/components/home/ServicesShowcaseSection";
import { CorporateTrustSection } from "@/components/home/CorporateTrustSection";
import { QuickIbanSection } from "@/components/home/QuickIbanSection";
import { GalleryShowcaseSection } from "@/components/home/GalleryShowcaseSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { ContactVolunteerBand } from "@/components/home/ContactVolunteerBand";
import { GalleryShowcasePhotos } from "@/components/home/GalleryShowcasePhotos";
import { getManagedContent } from "@/data/cms-field-photos";
import { HERO_SLIDES } from "@/data/homepage";

async function ManagedHomeShowcase() {
  const content = await getManagedContent();
  const images = content?.images;
  const slides = HERO_SLIDES.map((slide) => {
    const imageUrl = images?.[`slide:${slide.id}`];
    return imageUrl ? { ...slide, imageUrl, imageAlt: slide.tabTitle } : slide;
  });
  return <><HeroSection slides={slides} /><ServicesShowcaseSection images={images} /></>;
}

async function ManagedBlogPreview() {
  return <BlogPreviewSection posts={(await getManagedContent())?.blog} />;
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<><HeroSection /><ServicesShowcaseSection /></>}>
        <ManagedHomeShowcase />
      </Suspense>
      <CorporateTrustSection />
      <QuickIbanSection />
      <GalleryShowcaseSection
        photoGrid={
          <Suspense fallback={
            <div aria-hidden="true" className="grid grid-cols-2 gap-4 lg:col-span-6">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="aspect-[4/3] rounded-xl bg-surface-neutral" />
              ))}
            </div>
          }>
            <GalleryShowcasePhotos />
          </Suspense>
        }
      />
      <Suspense fallback={<BlogPreviewSection />}><ManagedBlogPreview /></Suspense>
      <ContactVolunteerBand />
    </>
  );
}
