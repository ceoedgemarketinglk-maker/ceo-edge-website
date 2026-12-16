import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  MessageSquareQuote,
  MinusCircle,
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { SOLUTIONS_LIST, type SolutionPageData } from "@/data/solutions";
import { SITE_CONFIG, buildWhatsAppLink } from "@/config/site";
import { getFaqJsonLd } from "@/lib/seo";

export default function SolutionPageTemplate({
  solution,
}: {
  solution: SolutionPageData;
}) {
  const faqJsonLd = getFaqJsonLd(solution.faqs);
  const otherSolutions = SOLUTIONS_LIST.filter(
    (item) => item.slug !== solution.slug
  );

  const primaryCtaText =
    solution.primaryCtaLabel ?? `Discuss ${solution.navLabel} With Tishan`;
  const hasExpandedLayout = Boolean(
    solution.areasReviewed || solution.sessionOffer || solution.notReadyYet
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

      {/* 01 · HERO BAND */}
      <section className="border-b border-[#D2D2D7] bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            {solution.eyebrow}
          </span>

          <h1 className="font-editorial mt-5 text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
            {solution.headline}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {solution.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <Link
              href="/#lets-talk"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5]"
            >
              {primaryCtaText}
              <ArrowRight className="h-4 w-4" />
            </Link>

            {solution.sessionOffer || solution.areasReviewed ? (
              <a
                href="#what-you-receive"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
              >
                <FileText className="h-4 w-4 text-[#0071E3]" />
                See What You Receive
              </a>
            ) : (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
              >
                <MessageCircle className="h-4 w-4 text-[#0071E3]" />
                Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 02 · FIT ASSESSMENT (EXPANDED) OR COMPACT FALLBACK FOR OTHER SOLUTIONS */}
      {hasExpandedLayout ? (
        <>
          {/* GOOD FIT VS NOT READY YET */}
          <section className="border-b border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                  Fit Check
                </span>
                <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                  Is this the right starting point for your business?
                </h2>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-[#0071E3] bg-[#FFFFFF] p-6 ring-1 ring-[#0071E3]/15 sm:p-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                    Strong fit right now
                  </div>
                  <ul className="mt-5 space-y-4">
                    {solution.whoItHelps.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#1D1D1F]"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0071E3]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {solution.notReadyYet && (
                  <div className="rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF]/80 p-6 sm:p-8">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
                      Not the right starting point if
                    </div>
                    <ul className="mt-5 space-y-4">
                      {solution.notReadyYet.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#6E6E73]"
                        >
                          <MinusCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#86868B]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Tishan's Honest Note */}
              <aside className="mt-6 rounded-3xl border border-[#1D1D1F] bg-[#1D1D1F] p-6 text-white sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                  <MessageSquareQuote className="h-4 w-4" />
                  Tishan&apos;s Note
                </div>
                <p className="font-editorial mt-3 text-lg leading-relaxed text-white sm:text-xl">
                  &ldquo;{solution.honestNote}&rdquo;
                </p>
                <p className="mt-3 text-xs text-white/70">
                  {SITE_CONFIG.founderName}, {SITE_CONFIG.founderTitle}
                </p>
              </aside>
            </div>
          </section>

          {/* 03 · AREAS REVIEWED & SCOPED PAID SESSION */}
          {(solution.areasReviewed || solution.sessionOffer) && (
            <section
              id="what-you-receive"
              className="scroll-mt-20 border-b border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24"
            >
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                {solution.areasReviewed && (
                  <div>
                    <div className="max-w-3xl">
                      <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        Diagnostic Scope
                      </span>
                      <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                        Areas reviewed according to your business needs
                      </h2>
                      {solution.areasReviewedIntro && (
                        <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
                          {solution.areasReviewedIntro}
                        </p>
                      )}
                    </div>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {solution.areasReviewed.map((item) => (
                        <div
                          key={item.number}
                          className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6"
                        >
                          <div>
                            <span className="font-editorial text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                              {item.number} · {item.area}
                            </span>
                            <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#6E6E73]">
                              What we investigate
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-[#1D1D1F]">
                              {item.whatWeInvestigate}
                            </p>
                          </div>

                          <div className="mt-5 border-t border-[#D2D2D7] pt-4">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0071E3]">
                              Typical output
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                              {item.typicalOutput}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Paid Starting Option Card */}
                {solution.sessionOffer && (
                  <div className="mt-12 rounded-[2rem] border border-[#0071E3] bg-[#F5F5F7] p-6 ring-1 ring-[#0071E3]/15 sm:p-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-[#0071E3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                        {solution.sessionOffer.eyebrow}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-1 text-xs font-semibold text-[#1D1D1F]">
                        <Clock className="h-3.5 w-3.5 text-[#0071E3]" />
                        {solution.sessionOffer.durationLabel}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-5 text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                      {solution.sessionOffer.title}
                    </h3>

                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#6E6E73]">
                      {solution.sessionOffer.intro}
                    </p>

                    <div className="mt-6 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5 sm:p-6">
                      <div className="text-sm font-semibold text-[#1D1D1F]">
                        {solution.sessionOffer.deliverableHeading}
                      </div>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {solution.sessionOffer.deliverablePoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1D1D1F]/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 text-xs leading-relaxed text-[#6E6E73] sm:text-sm">
                      {solution.sessionOffer.scopeNote}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 04 · ILLUSTRATIVE 90-DAY PLAN VISUAL */}
          {solution.samplePlan && (
            <section className="border-b border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                    {solution.samplePlan.eyebrow}
                  </span>
                  <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                    {solution.samplePlan.heading}
                  </h2>
                  <p className="mt-2.5 text-sm font-medium text-[#6E6E73]">
                    {solution.samplePlan.disclaimer}
                  </p>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                  {solution.samplePlan.phases.map((phase, index) => (
                    <div
                      key={phase.timeframe}
                      className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                            {phase.timeframe}
                          </span>
                          <span className="font-editorial text-xs font-semibold text-[#86868B]">
                            Phase 0{index + 1}
                          </span>
                        </div>
                        <h3 className="font-editorial mt-4 text-xl font-semibold text-[#1D1D1F]">
                          {phase.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 05 · REAL-WORLD EVIDENCE & RELATED GUIDES */}
          {(solution.evidenceLinks || solution.guideLinks) && (
            <section className="border-b border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                {solution.evidenceLinks && (
                  <div>
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                      <div>
                        <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                          Evidence in Practice
                        </span>
                        <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                          How this thinking applies to real businesses
                        </h2>
                      </div>
                      <a
                        href="/stories/"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
                      >
                        View all client stories
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>

                    <div className="mt-7 grid gap-5 md:grid-cols-2">
                      {solution.evidenceLinks.map((proof) => (
                        <a
                          key={proof.clientName}
                          href={proof.href}
                          className="group rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 transition-all hover:border-[#0071E3] hover:bg-[#FFFFFF]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-editorial text-lg font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                              {proof.clientName}
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                            {proof.summary}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {solution.guideLinks && (
                  <div className="mt-12 border-t border-[#D2D2D7] pt-10">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                      <BookOpen className="h-4 w-4" />
                      Start Exploring Yourself
                    </div>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {solution.guideLinks.map((guide) => (
                        <a
                          key={guide.href}
                          href={guide.href}
                          className="group rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5 transition-all hover:border-[#0071E3]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-editorial text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                              {guide.title}
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                            {guide.description}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 06 · HOW SUCCESS IS ASSESSED */}
          {solution.commercialMeasures && (
            <section className="border-b border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-20">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                    <BarChart3 className="h-4 w-4" />
                    How Progress Is Assessed
                  </div>
                  <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                    Measured against your starting baseline
                  </h2>
                  {solution.commercialMeasuresIntro && (
                    <p className="mt-2.5 text-base leading-relaxed text-[#6E6E73]">
                      {solution.commercialMeasuresIntro}
                    </p>
                  )}
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                  {solution.commercialMeasures.map((measure) => (
                    <div
                      key={measure.title}
                      className="rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6"
                    >
                      <h3 className="font-editorial text-lg font-semibold text-[#1D1D1F]">
                        {measure.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                        {measure.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 07 · WHAT HAPPENS NEXT */}
          {solution.engagementSteps && (
            <section className="border-b border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                    What Happens Next
                  </span>
                  <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                    How an engagement starts
                  </h2>
                </div>

                <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {solution.engagementSteps.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                        {item.step}
                      </span>
                      <h3 className="font-editorial mt-3 text-lg font-semibold text-[#1D1D1F]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        /* STANDARD LAYOUT FOR OTHER SOLUTIONS UNTIL THEIR EXPANDED DATA IS ADDED */
        <section className="border-b border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 sm:p-7">
                  <h2 className="font-editorial text-2xl font-semibold text-[#1D1D1F]">
                    Who this helps most
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {solution.whoItHelps.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#1D1D1F]"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0071E3]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <aside className="mt-6 rounded-3xl border border-[#1D1D1F] bg-[#1D1D1F] p-6 text-white sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                    <MessageSquareQuote className="h-4 w-4" />
                    Tishan&apos;s Note
                  </div>
                  <p className="font-editorial mt-3 text-lg leading-relaxed text-white">
                    &ldquo;{solution.honestNote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs text-white/70">
                    {SITE_CONFIG.founderName}, {SITE_CONFIG.founderTitle}
                  </p>
                </aside>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-editorial text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                  How we work through this together
                </h2>
                <p className="mt-2 text-sm text-[#6E6E73]">
                  Clear, transparent work with practical steps and plain-English
                  reporting.
                </p>

                <div className="mt-6 space-y-4">
                  {solution.howWeDoIt.map((step) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5 sm:p-6"
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#1D1D1F]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ + CLOSING CTA + OTHER SOLUTIONS */}
      <section className="bg-[#F5F5F7] pb-24 pt-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Common Questions
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F]">
              Straight answers before you decide
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion faqs={solution.faqs} />
          </div>

          {/* Closing Conversion Box */}
          <div className="mt-14 rounded-[2rem] border border-[#D2D2D7] bg-[#FFFFFF] p-7 text-center sm:p-10">
            <h2 className="font-editorial text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
              Ready to talk through your business situation?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6E6E73] sm:text-base">
              Share what you sell, what you have tried, and where enquiries seem
              to slow down. We will use an initial conversation to decide the
              most sensible next step.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/#lets-talk"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5] sm:w-auto"
              >
                {primaryCtaText}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#0071E3]" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Other Solutions Strip */}
          <div className="mt-14 border-t border-[#D2D2D7] pt-10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
              Other ways we help businesses grow
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {otherSolutions.map((other) => (
                <Link
                  key={other.slug}
                  href={`/solutions/${other.slug}/`}
                  className="group rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4 transition-all hover:border-[#0071E3]"
                >
                  <div className="text-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                    {other.navLabel}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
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
