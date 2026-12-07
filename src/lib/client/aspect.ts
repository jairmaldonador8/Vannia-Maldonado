import type { CaseStudy } from "@/content/types";

export function aspectClass(c: CaseStudy): string {
  const { width = 1, height = 1 } = c.composite ?? {};
  return height / width > 1.1 ? "aspect-[4/5]" : "aspect-square";
}
