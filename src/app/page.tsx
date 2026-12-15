import { HeroSlider } from "@/components/HeroSlider";
import { AboutSection } from "@/components/AboutSection";
import { PackagesSection } from "@/components/PackagesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialSection } from "@/components/TestimonialSection";
import { ArticlesSection } from "@/components/ArticlesSection";
import { CtaBanner } from "@/components/CtaBanner";
import { ContactSection } from "@/components/ContactSection";
import { fetchPackages } from "@/lib/packages-repo";
import { fetchInstagramGallery } from "@/lib/instagram";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [packages, instagramFeed] = await Promise.all([
    fetchPackages(),
    fetchInstagramGallery(),
  ]);

  return (
    <>
      <HeroSlider />
      <PackagesSection packages={packages} />
      <WhyChooseSection />
      <GallerySection initialFeed={instagramFeed} />
      <TestimonialSection />
      <ArticlesSection />
      <CtaBanner />
      <AboutSection />
      <ContactSection packages={packages} />
    </>
  );
}
