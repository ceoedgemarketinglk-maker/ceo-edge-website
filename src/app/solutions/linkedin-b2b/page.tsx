import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";
import { getSolutionBySlug } from "@/data/solutions";
import { createPageMetadata } from "@/lib/seo";

const solution = getSolutionBySlug("linkedin-b2b")!;

export const metadata: Metadata = createPageMetadata({
  title: solution.seoTitle,
  description: solution.seoDescription,
  path: `/solutions/${solution.slug}`,
});

export default function LinkedInB2BPage() {
  return <SolutionPageTemplate solution={solution} />;
}
