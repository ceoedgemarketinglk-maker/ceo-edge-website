import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, MessageCircle } from "lucide-react";
import { GUIDES_LIST, getGuideBySlug } from "@/data/guides";
import { SITE_CONFIG, buildWhatsAppLink } from "@/config/site";
import { createPageMetadata, getArticleJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES_LIST.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return createPageMetadata({
      title: "Guide Not Found | CEO Edge Marketing",
      description: "Simple growth guides from CEO Edge Marketing.",
      path: "/guides",
    });
  }

  return createPageMetadata({
    title: `${guide.title} | CEO Edge Marketing`,
    description: guide.summary,
    path: `/guides/${guide.slug}`,
    type: "article",
  });
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const articleJsonLd = getArticleJsonLd({
    title: guide.title,
    description: guide.summary,
    slug: guide.slug,
    publishedAt: guide.publishedAt,
  });
  const otherGuides = GUIDES_LIST.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-[#FAF9F6] py-12 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/guides/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E4D4B] hover:text-[#C86D2D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all Simple Guides
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#1E4D4B]">
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#E6DFD3]">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#4A5568]">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
            <span className="text-[#4A5568]">
              By {SITE_CONFIG.founderName}
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-[#162032] sm:text-4xl">
            {guide.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#4A5568]">
            {guide.summary}
          </p>

          {/* Key Takeaway Card */}
          <div className="mt-8 rounded-2xl border border-[#1E4D4B]/20 bg-[#EAF2F1] p-5 sm:p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1E4D4B]">
              In Short
            </div>
            <p className="mt-1.5 text-base font-medium leading-relaxed text-[#162032]">
              {guide.keyTakeaway}
            </p>
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-8 rounded-3xl border border-[#E6DFD3] bg-white p-6 sm:p-10">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-editorial text-2xl font-semibold text-[#162032]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#4A5568]">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="border-t border-[#E6DFD3] pt-7">
              <h3 className="font-editorial text-xl font-semibold text-[#162032]">
                Want to talk through how this applies to your business?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                Every business is slightly different. Send me a quick note or
                WhatsApp message and I&apos;ll share an honest opinion on your
                best first move.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#lets-talk"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AD5B22]"
                >
                  Start a Friendly Conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppLink(
                    `Hi Tishan, I just read "${guide.title}" on your website and wanted to ask a quick question about my business.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#162032]/20 bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#162032] transition-colors hover:bg-[#F3EFE7]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E4D4B]" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Keep Reading */}
          <div className="mt-12">
            <h2 className="font-editorial text-xl font-semibold text-[#162032]">
              More Simple Guides
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {otherGuides.map((other) => (
                <Link
                  key={other.slug}
                  href={`/guides/${other.slug}/`}
                  className="group rounded-2xl border border-[#E6DFD3] bg-white p-5 transition-all hover:border-[#C86D2D]/50 hover:shadow-xs"
                >
                  <div className="text-xs font-semibold text-[#1E4D4B]">
                    {other.category}
                  </div>
                  <div className="font-editorial mt-2 text-base font-semibold text-[#162032] group-hover:text-[#C86D2D]">
                    {other.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
