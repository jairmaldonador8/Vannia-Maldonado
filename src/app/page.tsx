import { HeroBrand } from "@/components/brand/HeroBrand";
import { Statements } from "@/components/home/Statements";
import { WhatIDo } from "@/components/home/WhatIDo";
import { CasesGrid } from "@/components/home/CasesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function HomePage() {
  return (
    <>
      <HeroBrand />
      <Statements />
      <WhatIDo />
      <CasesGrid />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
