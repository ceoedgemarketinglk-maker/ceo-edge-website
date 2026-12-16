import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { SOLUTIONS_LIST, type SolutionPageData } from "@/data/solutions";
import { buildWhatsAppLink } from "@/config/site";
import { getFaqJsonLd } from "@/lib/seo";

const PRIMARY_CTA_LABEL = "Book a Free 15-Minute Intro Chat";

const HERO_IMAGES: Record<
  SolutionPageData["heroVisualKind"],
  { src: string; badge: string }
> = {
  strategy: {
    src: "/images/hero-marketing-strategy.webp",
    badge: "Sample output",
  },
  google: {
    src: "/images/hero-google-ads.webp",
    badge: "Illustrative campaign example",
  },
  meta: {
    src: "/images/hero-meta-ads.webp",
    badge: "Illustrative creative preview",
  },
  linkedin: {
    src: "/images/hero-linkedin-ads.webp",
    badge: "Illustrative campaign example",
  },
};

function HeroServiceVisual({
  kind,
  alt,
  label,
}: {
  kind: SolutionPageData["heroVisualKind"];
  alt: string;
  label: string;
}) {
  const asset = HERO_IMAGES[kind];

  return (
    <div>
      <img
        src={asset.src}
        alt={alt}
        width={800}
        height={600}
        loading="eager"
        decoding="async"
        className="aspect-[4/3] w-full rounded-2xl object-cover"
      />
      <p className="mt-2.5 text-xs font-medium text-[#6E6E73]">
        {label || asset.badge}
      </p>
    </div>
  );
}

export default function SolutionPageTemplate({
  solution,
}: {
  solution: SolutionPageData;
}) {
  const faqJsonLd = getFaqJsonLd(solution.faqs);
  const otherSolutions = SOLUTIONS_LIST.filter(
    (item) => item.slug !== solution.slug
  );

  const whatsappHref = buildWhatsAppLink(
    `Hi Tishan, I read your ${solution.navLabel} page and would like to discuss how this fits my business.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO BAND */}
      <section className="border-b border-[#D2D2D7] bg-[#FFFFFF] py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                {solution.eyebrow}
              </span>

              <h1 className="font-editorial mt-4 text-[34px] font-bold leading-[1.18] tracking-tight text-[#1D1D1F] sm:text-[52px] sm:leading-[1.15]">
                {solution.headline}
              </h1>

              <p className="mt-4 text-[17px] leading-[1.6] text-[#6E6E73] sm:text-[18px]">
                {solution.intro}
              </p>

              {solution.supportingLine && (
                <p className="mt-3 text-base leading-[1.6] text-[#1D1D1F] sm:text-[17px]">
                  {solution.supportingLine}
                </p>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/#lets-talk"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#005BB5]"
                >
                  {PRIMARY_CTA_LABEL}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#what-you-receive"
                  className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-base font-semibold text-[#0071E3] transition-colors hover:text-[#005BB5]"
                >
                  Explore what we manage
                </a>
              </div>

              <p className="mt-4 text-sm leading-[1.55] text-[#6E6E73]">
                {solution.heroFootnote}
              </p>
            </div>

            <div className="lg:col-span-5">
              <HeroServiceVisual
                kind={solution.heroVisualKind}
                alt={solution.heroVisualAlt}
                label={solution.heroVisualLabel}
              />
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] px-5 py-4">
            <p className="text-base leading-[1.6] text-[#1D1D1F] sm:text-[17px]">
              {solution.fitStatement}
            </p>
          </div>
        </div>
      </section>

      {/* 2. SIX REVIEW OR CAMPAIGN CARDS */}
      <section
        id="what-you-receive"
        className="scroll-mt-24 border-b border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              {solution.cardsSectionEyebrow}
            </span>
            <h2 className="font-editorial mt-3 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
              {solution.cardsSectionHeading}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
              {solution.cardsSectionIntro}
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solution.serviceCards.map((card) => (
              <div
                key={card.number}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0071E3]/10 text-xs font-bold text-[#0071E3]">
                      {card.number}
                    </span>
                    <h3 className="font-editorial text-[19px] font-semibold leading-[1.35] text-[#1D1D1F] sm:text-[20px]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-base leading-[1.625] text-[#6E6E73]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#D2D2D7] pt-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                    {card.outcomeLabel}
                  </div>
                  <p className="mt-1.5 text-[15px] font-medium leading-[1.6] text-[#1D1D1F]">
                    {card.outcomeText}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {solution.relationshipNote && (
            <div className="mt-8 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5 sm:p-6">
              <p className="text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
                {solution.relationshipNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. WORK EXAMPLE */}
      <section className="border-b border-[#D2D2D7] bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-[#D2D2D7] pb-3">
                <span className="font-editorial text-base font-semibold text-[#1D1D1F]">
                  {solution.proofExample.clientOrTitle}
                </span>
                <span className="rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-medium text-[#6E6E73]">
                  {solution.proofExample.visualBadge}
                </span>
              </div>

              {solution.proofExample.annotations && (
                <div className="mt-4 space-y-3">
                  {solution.proofExample.annotations.map((note) => (
                    <div
                      key={note.label}
                      className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        {note.label}
                      </div>
                      <p className="mt-1.5 text-[15px] leading-[1.6] text-[#1D1D1F]">
                        {note.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Example in Practice
              </span>
              <h2 className="font-editorial mt-3 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
                {solution.proofExample.heading}
              </h2>
              <p className="mt-3.5 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
                {solution.proofExample.summary}
              </p>

              {solution.proofExample.ctaLabel && solution.proofExample.ctaHref && (
                <div className="mt-6">
                  <Link
                    href={solution.proofExample.ctaHref}
                    className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#0071E3] transition-colors hover:text-[#005BB5]"
                  >
                    {solution.proofExample.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGY SESSION + 90-DAY PLAN (STRATEGY) OR MONTHLY SCOPE AND FEES (CAMPAIGN PAGES) */}
      <section className="border-b border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[#D2D2D7] bg-[#FFFFFF] p-6 sm:p-10">
            <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              {solution.scopeBlock.eyebrow}
            </span>
            <h2 className="font-editorial mt-3 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
              {solution.scopeBlock.heading}
            </h2>

            <div className="mt-4 max-w-4xl space-y-3.5 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
              {solution.scopeBlock.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {solution.scopeBlock.mode === "strategy" && solution.planPhases && (
              <div className="mt-8 rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="font-editorial text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                    Inside a 90-Day Priority Plan
                  </h3>
                  {solution.planDisclaimer && (
                    <p className="text-sm text-[#6E6E73]">
                      {solution.planDisclaimer}
                    </p>
                  )}
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {solution.planPhases.map((phase) => (
                    <div
                      key={phase.timeframe}
                      className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-6"
                    >
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        {phase.timeframe}
                      </span>
                      <h4 className="font-editorial mt-2 text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                        {phase.title}
                      </h4>
                      <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                        Priority and practical action
                      </div>
                      <p className="mt-1.5 text-base leading-[1.6] text-[#1D1D1F]">
                        {phase.action}
                      </p>
                      <div className="mt-3.5 border-t border-[#D2D2D7] pt-3 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        How progress is assessed
                      </div>
                      <p className="mt-1.5 text-[15px] leading-[1.6] text-[#6E6E73]">
                        {phase.assessment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {solution.scopeBlock.mode === "strategy" &&
              solution.scopeBlock.howToStartSteps && (
                <div className="mt-8">
                  <h3 className="font-editorial text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                    How to start
                  </h3>
                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    {solution.scopeBlock.howToStartSteps.map((item) => (
                      <div
                        key={item.step}
                        className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-6"
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                          {item.step}
                        </span>
                        <h4 className="font-editorial mt-1.5 text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-base leading-[1.6] text-[#6E6E73]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {solution.scopeBlock.mode === "meta" &&
              solution.scopeBlock.metaOptions && (
                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {solution.scopeBlock.metaOptions.map((opt) => (
                    <div
                      key={opt.title}
                      className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-6"
                    >
                      <h3 className="font-editorial text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                        {opt.title}
                      </h3>
                      <p className="mt-2 text-base leading-[1.6] text-[#6E6E73]">
                        {opt.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            {solution.scopeBlock.twoColumn && (
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-6">
                  <h3 className="font-editorial text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                    {solution.scopeBlock.twoColumn.leftHeading}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {solution.scopeBlock.twoColumn.leftPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-base leading-[1.6] text-[#1D1D1F]"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0071E3]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-6">
                  <h3 className="font-editorial text-[19px] font-semibold text-[#1D1D1F] sm:text-[20px]">
                    {solution.scopeBlock.twoColumn.rightHeading}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {solution.scopeBlock.twoColumn.rightPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-base leading-[1.6] text-[#1D1D1F]"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0071E3]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {solution.scopeBlock.reviewFocus && (
              <div className="mt-6 rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                  What the review focuses on
                </div>
                <p className="mt-1.5 text-base leading-[1.6] text-[#1D1D1F]">
                  {solution.scopeBlock.reviewFocus}
                </p>
              </div>
            )}

            {solution.scopeBlock.ownershipNote && (
              <p className="mt-6 text-base leading-[1.6] text-[#6E6E73]">
                {solution.scopeBlock.ownershipNote}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 5. FAQS, CLOSING CTA & COMPACT RELATED SERVICES */}
      <section className="bg-[#FFFFFF] pb-24 pt-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Common Questions
            </span>
            <h2 className="font-editorial mt-3 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
              {solution.faqHeading}
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion faqs={solution.faqs} />
          </div>

          {/* Closing CTA Panel */}
          <div className="mt-14 rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-7 text-center sm:p-10">
            <div className="mx-auto inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              <CalendarCheck className="h-4 w-4" />
              Next Step
            </div>
            <h2 className="font-editorial mt-2 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
              {solution.closingHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
              {solution.closingBody}
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/#lets-talk"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#005BB5] sm:w-auto"
              >
                {PRIMARY_CTA_LABEL}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#0071E3]" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Compact Related Services Strip */}
          <div className="mt-12 border-t border-[#D2D2D7] pt-8">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
              Other solutions
            </h3>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
              {otherSolutions.map((other) => (
                <Link
                  key={other.slug}
                  href={`/solutions/${other.slug}/`}
                  className="group rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5 transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF]"
                >
                  <div className="text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                    {other.navLabel}
                  </div>
                  <div className="mt-1 text-sm leading-[1.55] text-[#6E6E73]">
                    {other.shortTagline}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
