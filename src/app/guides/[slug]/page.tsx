import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
} from "lucide-react";
import { getAllGuideSlugs, getGuideBySlug } from "@/data/guides";
import { SITE_CONFIG, SITE_URL, buildWhatsAppLink } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return createPageMetadata({
      title: `Guide Not Found | ${SITE_CONFIG.brandName}`,
      description: "Practical marketing guides for business owners.",
      path: "/guides/",
    });
  }

  return createPageMetadata({
    title: guide.seoTitle,
    description: guide.description,
    path: `/guides/${guide.slug}/`,
    type: "article",
  });
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const whatsappUrl = buildWhatsAppLink(
    `Hi Tishan, I was reading your guide "${guide.title}" and would like to discuss my business.`
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: `${SITE_URL}/images/og-cover.png`,
    datePublished: guide.updatedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/guides/${guide.slug}/`,
    },
    author: {
      "@type": "Person",
      name: SITE_CONFIG.founderName,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/ceo-edge-logo.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: `${SITE_URL}/guides/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: `${SITE_URL}/guides/${guide.slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ARTICLE HEADER */}
      <section className="bg-[#FFFFFF] pb-10 pt-10 sm:pb-14 sm:pt-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/guides/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Guides &amp; Tools
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6E73]">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-[#1D1D1F] sm:text-5xl">
            {guide.title}
          </h1>

          <p className="mt-5 text-sm font-medium text-[#6E6E73]">
            By{" "}
            <Link
              href="/about/"
              className="font-semibold text-[#1D1D1F] underline-offset-4 hover:text-[#0071E3] hover:underline"
            >
              {SITE_CONFIG.founderName}
            </Link>{" "}
            · Founder, {SITE_CONFIG.brandName}
          </p>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <article className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Opening Summary */}
          <div className="space-y-4 text-base leading-relaxed text-[#1D1D1F]/90 sm:text-lg">
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Visual Table / Framework Block (Guides 1, 2 & 4) */}
          {guide.tableBlock && (
            <div className="mt-10 overflow-hidden rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7]">
              <div className="border-b border-[#D2D2D7] px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                  {guide.tableBlock.eyebrow}
                </span>
                <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1D1D1F]">
                  {guide.tableBlock.heading}
                </h2>
              </div>

              {/* Column Headers on Desktop */}
              <div className="hidden border-b border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-[#6E6E73] sm:grid sm:grid-cols-12 sm:gap-6">
                <div className="sm:col-span-3">
                  {guide.tableBlock.columns[0]}
                </div>
                <div className="sm:col-span-4">
                  {guide.tableBlock.columns[1]}
                </div>
                <div className="sm:col-span-5">
                  {guide.tableBlock.columns[2]}
                </div>
              </div>

              <div className="divide-y divide-[#D2D2D7] bg-[#FFFFFF]">
                {guide.tableBlock.rows.map((row) => (
                  <div
                    key={row.col1}
                    className="grid gap-3 p-5 sm:grid-cols-12 sm:gap-6 sm:p-6"
                  >
                    <div className="sm:col-span-3">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E6E73] sm:hidden">
                        {guide.tableBlock?.columns[0]}
                      </div>
                      <div className="font-editorial text-base font-semibold text-[#1D1D1F]">
                        {row.col1}
                      </div>
                    </div>
                    <div className="sm:col-span-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E6E73] sm:hidden">
                        {guide.tableBlock?.columns[1]}
                      </div>
                      <p className="text-sm leading-relaxed text-[#1D1D1F]/90">
                        {row.col2}
                      </p>
                    </div>
                    <div className="sm:col-span-5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#0071E3] sm:hidden">
                        {guide.tableBlock?.columns[2]}
                      </div>
                      <p className="text-sm leading-relaxed text-[#6E6E73]">
                        {row.col3}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Side-by-Side Visual Contrast Block (Guides 3 & 5) */}
          {guide.contrastBlock && (
            <div className="mt-10 rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                {guide.contrastBlock.eyebrow}
              </span>
              <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1D1D1F]">
                {guide.contrastBlock.heading}
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF]/80 p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
                    {guide.contrastBlock.typicalTitle}
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#6E6E73]">
                    {guide.contrastBlock.typicalPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#86868B]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#0071E3] bg-[#FFFFFF] p-5 ring-1 ring-[#0071E3]/15">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                    {guide.contrastBlock.strategyTitle}
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#1D1D1F]">
                    {guide.contrastBlock.strategyPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Main Sections */}
          <div className="mt-12 space-y-12">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-editorial text-2xl font-semibold leading-snug text-[#1D1D1F] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#6E6E73] sm:text-[17px]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.relatedLink && (
                  <div className="mt-5">
                    <Link
                      href={section.relatedLink.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
                    >
                      {section.relatedLink.label}
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Highlighted Diagnostic Checklist Card */}
          <div className="mt-14 rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
              {guide.checklist.eyebrow}
            </span>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1D1D1F]">
              {guide.checklist.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
              {guide.checklist.intro}
            </p>

            <ul className="mt-5 space-y-3">
              {guide.checklist.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4 text-sm leading-relaxed text-[#1D1D1F]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-[#6E6E73]">
              {guide.checklist.outro}
            </p>

            {guide.stage === "foundational" && (
              <div className="mt-5">
                <Link
                  href="/guides/#planning-tools"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0071E3] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0071E3] transition-colors hover:bg-[#0071E3] hover:text-white sm:text-sm"
                >
                  Open the interactive worksheet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Real Client Stories Proof Strip */}
          <div className="mt-12">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
              Related Client Stories
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {guide.proofLinks.map((proof) => (
                <Link
                  key={proof.href}
                  href={proof.href}
                  className="group rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5 transition-all hover:border-[#0071E3] hover:bg-[#FFFFFF]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                      {proof.clientName}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                    {proof.context}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* RELATED SOLUTIONS & GUIDES */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-2xl font-semibold text-[#1D1D1F]">
            Explore next
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {guide.relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5 transition-all hover:border-[#0071E3]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA (WITH EXTRA BOTTOM PADDING FOR MOBILE WHATSAPP CLEARANCE) */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] pb-24 pt-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-editorial text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
            {guide.closing.heading}
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#6E6E73]">
            {guide.closing.body}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/#lets-talk"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5] sm:w-auto"
            >
              {guide.closing.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
