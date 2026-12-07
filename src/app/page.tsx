import { HeroBrand } from "@/components/brand/HeroBrand";
import { AboutIntro } from "@/components/home/AboutIntro";
import { Statements } from "@/components/home/Statements";
import { WhatIDo } from "@/components/home/WhatIDo";
import { Journey } from "@/components/home/Journey";
import { CasesGrid } from "@/components/home/CasesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function HomePage() {
  return (
    <>
      <HeroBrand />
      <AboutIntro />
      <Statements />
      <WhatIDo />
      <Journey />
      <CasesGrid />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
