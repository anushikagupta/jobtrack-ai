import { AboutSection } from "@/components/Home/AboutSection";
import { BannerSection } from "@/components/Home/BannerSection";
import { FeatureSection } from "@/components/Home/FeatireSection";
import { Footer } from "@/components/Home/Footer";
import { GetStartedSection } from "@/components/Home/GetStartedSection";
import { HeaderSection } from "@/components/Home/HeaderSection";
import { StepsSection } from "@/components/Home/StepsSection";
import { Testimonial } from "@/components/Home/Testimonial";

export default function Home() {
  return (
    <main className="flex-1 bg-white font-sans text-slate-900">
      <HeaderSection />
      <BannerSection />
      <AboutSection />
      <FeatureSection />
      <Testimonial />
      <StepsSection/>
      <GetStartedSection />
      <Footer/>
    </main>
  );
}
