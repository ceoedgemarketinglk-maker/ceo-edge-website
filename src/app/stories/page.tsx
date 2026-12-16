import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { CLIENT_STORIES } from "@/data/stories";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Client Stories | Why Customers Hesitate | CEO Edge Marketing",
  description:
    "Different businesses. Different customer questions. See how aligning your message, website, and follow up changes how customers choose you.",
  path: "/stories/",
});

const STORIES_FAQ = [
  {
    number: "01",
    question: "Why do customers stop replying after I send a quote?",
    answer:
      "Sometimes price is not the only hesitation. Customers may still be unsure about what is included, delivery timelines, payment terms, or how to proceed. Following up with clear answers and the earliest available start or delivery date gives them a concrete reason to reply.",
  },
  {
    number: "02",
    question: "How can I turn more WhatsApp enquiries into orders?",
    answer:
      "Test ordering from your own post on a phone and notice where you have to repeat yourself. Carry the selected item into the message, confirm the total price including delivery, and explain the exact next step to place the order.",
  },
  {
    number: "03",
    question: "Are my ads attracting the wrong customers?",
    answer:
      "Before changing targeting, review the last ten to twenty enquiries from each campaign. If most wanted a service you offer in an area you cover, check your lead form questions, landing page clarity, and follow up process before adjusting ad settings.",
  },
  {
    number: "04",
    question: "Which marketing actually brings in sales?",
    answer:
      "Record how each enquiry started, whether it led to a sale, and what the order or contract was worth. Compare your acquisition and delivery costs against the revenue won, keeping open quotes separate from lost sales.",
  },
  {
    number: "05",
    question: "Do I need to be running ads before working with you?",
    answer:
      "No. The first step is understanding your business, your offer, and where potential customers drop off. Running ads may be part of the solution, but fixing your message, website, or follow up often comes first.",
  },
  {
    number: "06",
    question: "Do you provide marketing strategy as well as campaign management?",
    answer:
      "Yes. Engagements can start with a customer journey and marketing strategy review, followed by hands on campaign management and ongoing optimisation across Google, Meta, or LinkedIn.",
  },
];

function findStoryImage(slug: string): string | null {
  const extensions = ["webp", "png", "jpg", "jpeg"];
  for (const ext of extensions) {
    const filePath = path.join(
      process.cwd(),
      "public",
      "images",
      "stories",
      `${slug}.${ext}`
    );
    if (fs.existsSync(filePath)) {
      return `/images/stories/${slug}.${ext}`;
    }
  }
  return null;
}

export default function StoriesPage() {
  const storiesWithImages = CLIENT_STORIES.map((story) => ({
    ...story,
    imageSrc: findStoryImage(story.slug),
  }));

  return (
    <>
      {/* 01 · HERO */}
      <section className="bg-[#FFFFFF] pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Client Stories
            </span>
            <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
              Behind every enquiry is a buying decision.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#6E6E73]">
              Different businesses. Different customer questions. See how
              aligning your message, website, and follow up changes how
              customers choose you.
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {storiesWithImages.map((story) => (
              <a
                key={story.id}
                href={`#${story.slug}`}
                className="rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
              >
                {story.clientName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · FIVE CLIENT STORIES */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          {storiesWithImages.map((story, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={story.id}
                id={story.slug}
                className="scroll-mt-24 rounded-[2rem] border border-[#D2D2D7] bg-[#FFFFFF] p-6 shadow-xs sm:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        {story.tag}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                        {story.category}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold text-[#1D1D1F]">
                        {story.clientName}
                      </span>
                      {story.websiteUrl && (
                        <a
                          href={story.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
                        >
                          Visit site
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <h2 className="font-editorial mt-2 text-2xl font-semibold leading-snug text-[#1D1D1F] sm:text-3xl">
                      {story.question}
                    </h2>

                    {/* Mobile Image Placement */}
                    {story.imageSrc && (
                      <div className="mt-5 overflow-hidden rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] lg:hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={story.imageSrc}
                          alt={story.imageAlt}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="mt-5 space-y-4 text-base leading-relaxed text-[#6E6E73]">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                          The Situation
                        </div>
                        <p className="mt-1">{story.challenge}</p>
                      </div>

                      <div className="rounded-2xl border border-[#0071E3]/20 bg-[#0071E3]/5 p-4 sm:p-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                          What We Changed
                        </div>
                        <p className="mt-1.5 text-[#1D1D1F]/90">
                          {story.approach}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 border-t border-[#D2D2D7]/80 pt-4 text-xs font-medium text-[#86868B]">
                      {story.focusAreas}
                    </p>
                  </div>

                  {/* Desktop Image / Strategic Summary Column */}
                  <div
                    className={`hidden lg:col-span-5 lg:block ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {story.imageSrc ? (
                      <div className="overflow-hidden rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={story.imageSrc}
                          alt={story.imageAlt}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[4/3] flex-col justify-between rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-7">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                          Key Commercial Shift
                        </div>
                        <p className="font-editorial text-xl font-medium leading-snug text-[#1D1D1F]">
                          {story.outcome}
                        </p>
                        <div className="text-xs font-medium text-[#6E6E73]">
                          {story.clientName} · {story.category}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 03 · FAQ */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div>
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Common Questions
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Questions business owners ask
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {STORIES_FAQ.map((faq) => (
              <details
                key={faq.number}
                className="group rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 open:bg-[#FFFFFF]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left focus:outline-none [&::-webkit-details-marker]:hidden">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-editorial text-sm font-semibold text-[#0071E3]">
                      {faq.number}
                    </span>
                    <span className="font-editorial text-lg font-semibold text-[#1D1D1F] sm:text-xl">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-4 border-t border-[#D2D2D7]/70 pt-4 text-base leading-relaxed text-[#6E6E73]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · FINAL CONVERSION BLOCK */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
            Where are you losing potential customers?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            Maybe it happens before they enquire. Maybe it happens after you
            send a quotation. Tell me what your customers are asking and how
            you currently reply, and we will look at what to check next.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <a
              href="/#lets-talk"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-8 py-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5]"
            >
              Let’s Talk About Your Business
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="text-xs font-medium text-[#6E6E73]">
              A direct conversation with Tishan. No obligation to commit to a
              monthly package.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
