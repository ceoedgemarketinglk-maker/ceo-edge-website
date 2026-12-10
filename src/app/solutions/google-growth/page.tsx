import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";
import { getSolutionBySlug } from "@/data/solutions";
import { createPageMetadata } from "@/lib/seo";

const solution = getSolutionBySlug("google-growth")!;

export const metadata: Metadata = createPageMetadata({
  title: solution.seoTitle,
  description: solution.seoDescription,
  path: `/solutions/${solution.slug}`,
});

export default function GoogleGrowthPage() {
  return <SolutionPageTemplate solution={solution} />;
}
