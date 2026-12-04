import { HeroSection } from "@/components/home/HeroSection";
import { ServicesShowcaseSection } from "@/components/home/ServicesShowcaseSection";
import { CorporateTrustSection } from "@/components/home/CorporateTrustSection";
import { QuickIbanSection } from "@/components/home/QuickIbanSection";
import { GalleryShowcaseSection } from "@/components/home/GalleryShowcaseSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { ContactVolunteerBand } from "@/components/home/ContactVolunteerBand";
import { getGalleryFieldMedia } from "@/data/field-media";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesShowcaseSection />
      <CorporateTrustSection />
      <QuickIbanSection />
      <GalleryShowcaseSection photos={getGalleryFieldMedia().photos.slice(0, 4)} />
      <BlogPreviewSection />
      <ContactVolunteerBand />
    </>
  );
}
