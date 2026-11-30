import { HeroSection } from "@/components/home/HeroSection";
import { UrgentCampaignsSection } from "@/components/home/UrgentCampaignsSection";
import { ServicesShowcaseSection } from "@/components/home/ServicesShowcaseSection";
import { CorporateTrustSection } from "@/components/home/CorporateTrustSection";
import { PermanentWorksSection } from "@/components/home/PermanentWorksSection";
import { QuickIbanSection } from "@/components/home/QuickIbanSection";
import { GalleryShowcaseSection } from "@/components/home/GalleryShowcaseSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { ContactVolunteerBand } from "@/components/home/ContactVolunteerBand";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <UrgentCampaignsSection />
      <ServicesShowcaseSection />
      <CorporateTrustSection />
      <PermanentWorksSection />
      <QuickIbanSection />
      <GalleryShowcaseSection />
      <BlogPreviewSection />
      <ContactVolunteerBand />
    </>
  );
}
