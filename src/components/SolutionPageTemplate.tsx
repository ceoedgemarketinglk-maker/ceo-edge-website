import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MessageSquareQuote,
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Band */}
      <section className="border-b border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD3] bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1E4D4B]">
            <span className="h-2 w-2 rounded-full bg-[#C86D2D]" />
            {solution.eyebrow}
          </p>
          <h1 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-[#162032] sm:text-5xl">
            {solution.headline}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#4A5568]">
            {solution.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <Link
              href="/#lets-talk"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD5B22]"
            >
              Discuss {solution.navLabel} With Tishan
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppLink(
                `Hi Tishan, I read your ${solution.navLabel} page and would like to discuss how this fits my business.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#162032]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#162032] transition-colors hover:bg-[#F3EFE7]"
            >
              <MessageCircle className="h-4 w-4 text-[#1E4D4B]" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Who It Helps + How We Approach It */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Who It Helps */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E6DFD3] bg-[#FAF9F6] p-6 sm:p-7">
                <h2 className="font-editorial text-2xl font-semibold text-[#162032]">
                  Who this helps most
                </h2>
                <ul className="mt-5 space-y-4">
                  {solution.whoItHelps.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#162032]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C86D2D]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tishan's Honest Note */}
              <aside className="mt-6 rounded-3xl border border-[#1E4D4B]/20 bg-[#1E4D4B] p-6 text-[#FAF9F6] shadow-sm sm:p-7">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#F6C8A8]">
                  <MessageSquareQuote className="h-4 w-4" />
                  Tishan&apos;s Honest Note
                </div>
                <p className="mt-3 font-editorial text-lg leading-relaxed text-white">
                  &ldquo;{solution.honestNote}&rdquo;
                </p>
                <p className="mt-3 text-xs text-[#FAF9F6]/75">
                  — {SITE_CONFIG.founderName}, {SITE_CONFIG.founderTitle}
                </p>
              </aside>
            </div>

            {/* Step-by-step Plain-English Approach */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-2xl font-semibold text-[#162032] sm:text-3xl">
                How we work through this together
              </h2>
              <p className="mt-2 text-sm text-[#4A5568]">
                Clear, transparent work—no complicated reports or mystery
                tactics.
              </p>

              <div className="mt-6 space-y-4">
                {solution.howWeDoIt.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-[#E6DFD3] bg-[#FAF9F6]/60 p-5 sm:p-6"
                  >
                    <h3 className="font-editorial text-xl font-semibold text-[#162032]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#1E4D4B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E4D4B]">
              Common Questions
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#162032]">
              Straight answers before you decide
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion faqs={solution.faqs} />
          </div>

          {/* Other Solutions Strip */}
          <div className="mt-14 border-t border-[#E6DFD3] pt-10">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#4A5568]">
              Other ways we help businesses grow
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {otherSolutions.map((other) => (
                <Link
                  key={other.slug}
                  href={`/solutions/${other.slug}/`}
                  className="group rounded-2xl border border-[#E6DFD3] bg-white p-4 transition-all hover:border-[#C86D2D]/50 hover:shadow-xs"
                >
                  <div className="text-sm font-semibold text-[#162032] group-hover:text-[#C86D2D]">
                    {other.navLabel}
                  </div>
                  <div className="mt-1 text-xs text-[#4A5568]">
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
