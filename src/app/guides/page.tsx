import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { GUIDES_LIST } from "@/data/guides";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Simple Growth Guides | CEO Edge Marketing",
  description:
    "Plain-English guides for business owners on Facebook & Instagram boosting, Google vs. Meta vs. LinkedIn, and turning WhatsApp inquiries into customers.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  return (
    <>
      <section className="border-b border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD3] bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1E4D4B]">
            <BookOpen className="h-3.5 w-3.5 text-[#C86D2D]" />
            SIMPLE GROWTH GUIDES
          </p>
          <h1 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-[#162032] sm:text-5xl">
            Plain-English marketing guides for busy business owners.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4A5568]">
            Short, honest reads—written the way I explain things over a coffee.
            No industry jargon, no filler.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {GUIDES_LIST.map((guide) => (
              <article
                key={guide.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#E6DFD3] bg-[#FAF9F6] p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1E4D4B]">
                    <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#E6DFD3]">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#4A5568]">
                      <Clock className="h-3.5 w-3.5" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h2 className="font-editorial mt-5 text-xl font-semibold leading-snug text-[#162032]">
                    <Link
                      href={`/guides/${guide.slug}/`}
                      className="hover:text-[#C86D2D]"
                    >
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                    {guide.summary}
                  </p>
                </div>

                <Link
                  href={`/guides/${guide.slug}/`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D2D] hover:text-[#AD5B22]"
                >
                  Read this guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
