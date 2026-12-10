import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import {
  CLIENT_QUOTES,
  CLIENT_STORIES,
  CREDIBILITY_BRANDS,
} from "@/data/stories";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Client Stories | CEO Edge Marketing",
  description:
    "Honest stories showing how strategy-first customer journeys—not random ad boosting—help Sri Lankan and global businesses grow steadily.",
  path: "/stories",
});

export default function StoriesPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD3] bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1E4D4B]">
            <span className="h-2 w-2 rounded-full bg-[#C86D2D]" />
            CLIENT STORIES
          </p>
          <h1 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-[#162032] sm:text-5xl">
            How real businesses shift from chasing clicks to welcoming steady
            customers.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#4A5568]">
            We don&apos;t publish flashy vanity numbers. Here is the honest
            story of what changed when local and service businesses stopped
            guessing with ads and started listening to how their buyers decide.
          </p>

          <div className="mt-8 rounded-2xl border border-[#E6DFD3] bg-white px-5 py-4 text-sm text-[#4A5568]">
            Strategic experience across growing Sri Lankan SMEs &amp;
            recognized brands including{" "}
            <span className="font-semibold text-[#162032]">
              {CREDIBILITY_BRANDS.slice(0, -1).join(", ")}, and{" "}
              {CREDIBILITY_BRANDS[CREDIBILITY_BRANDS.length - 1]}
            </span>
            .
          </div>
        </div>
      </section>

      {/* Expanded Story Cards */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          {CLIENT_STORIES.map((story) => (
            <article
              key={story.id}
              className="rounded-3xl border border-[#E6DFD3] bg-[#FAF9F6] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1E4D4B] ring-1 ring-[#E6DFD3]">
                    {story.category} • {story.region}
                  </span>
                  <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#162032] sm:text-3xl">
                    {story.clientName}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#4A5568]">
                {story.expandedContext}
              </p>

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C86D2D]">
                    The Challenge
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                    {story.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1E4D4B]">
                    How We Approached the Customer
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                    {story.approach}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1E4D4B]/20 bg-[#EAF2F1]/70 p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#162032]">
                    What Changed
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#162032]">
                    {story.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E6DFD3] pt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#4A5568]">
                  Key Strategic Shifts
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {story.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#162032]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D4B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Client Quotes */}
      <section className="border-t border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-center text-3xl font-semibold text-[#162032]">
            In their own words
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CLIENT_QUOTES.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E6DFD3] bg-white p-7 shadow-2xs"
              >
                <div>
                  <Quote className="h-8 w-8 text-[#C86D2D]/35" />
                  <p className="mt-3 text-base leading-relaxed text-[#162032]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#E6DFD3] pt-4">
                  <div className="font-editorial text-base font-semibold text-[#162032]">
                    {item.clientName}
                  </div>
                  <div className="text-xs text-[#4A5568]">
                    {item.businessType} • {item.attribution}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#1E4D4B] p-8 text-center text-white sm:p-10">
            <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
              Want to map a clearer path for your own customers?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85">
              Start with a relaxed 15-minute intro chat or tell me where your
              business is getting stuck.
            </p>
            <Link
              href="/#lets-talk"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C86D2D] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD5B22]"
            >
              Start a Friendly Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
