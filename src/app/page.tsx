import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Story } from "@/components/home/Story";
import { CasesShowcase } from "@/components/home/CasesShowcase";
import { Technique } from "@/components/home/Technique";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { BookingSection } from "@/components/home/BookingSection";
import { FaqJsonLd } from "@/components/seo/JsonLd";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Story />
      <CasesShowcase />
      <Technique />
      <Testimonials />
      <Faq />
      <BookingSection />
      <FaqJsonLd />
    </>
  );
}
