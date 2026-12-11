import { HeroSlider } from "@/components/HeroSlider";
import { AboutSection } from "@/components/AboutSection";
import { PackagesSection } from "@/components/PackagesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialSection } from "@/components/TestimonialSection";
import { ArticlesSection } from "@/components/ArticlesSection";
import { CtaBanner } from "@/components/CtaBanner";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <PackagesSection />
      <WhyChooseSection />
      <GallerySection />
      <TestimonialSection />
      <ArticlesSection />
      <CtaBanner />
      <AboutSection />
      <ContactSection />
    </>
  );
}
