import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { CLIENT_STORIES } from "@/data/stories";
import { createPageMetadata, getFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Client Stories | Why Customers Hesitate | CEO Edge Marketing",
  description:
    "Different businesses. Different customer questions. See how aligning your message, website, and follow-up changes how customers choose you.",
  path: "/stories/",
});

const STORIES_FAQ = [
  {
    question: "Why do customers stop replying after I send a quote?",
    answer:
      "Sometimes price is not the only hesitation. Customers may still be unsure about what is included, delivery timelines, payment terms, or how to proceed. Following up with clear answers and the earliest available start or delivery date gives them a concrete reason to reply.",
  },
  {
    question: "How can I turn more WhatsApp enquiries into orders?",
    answer:
      "Test ordering from your own post on a phone and notice where you have to repeat yourself. Carry the selected item into the message, confirm the total price including delivery, and explain the exact next step to place the order.",
  },
  {
    question: "Are my ads attracting the wrong customers?",
    answer:
      "Before changing targeting, review the last ten to twenty enquiries from each campaign. If most wanted a service you offer in an area you cover, check your lead form questions, landing page clarity, and follow-up process before adjusting ad settings.",
  },
  {
    question: "Which marketing actually brings in sales?",
    answer:
      "Record how each enquiry started, whether it led to a sale, and what the order or contract was worth. Compare your acquisition and delivery costs against the revenue won, keeping open quotes separate from lost sales.",
  },
  {
    question: "Do I need to be running ads before working with you?",
    answer:
      "No. The first step is understanding your business, your offer, and where potential customers drop off. Running ads may be part of the solution, but fixing your message, website, or follow-up often comes first.",
  },
  {
    question: "Do you provide marketing strategy as well as campaign management?",
    answer:
      "Yes. Engagements can start with a customer journey and marketing strategy review, followed by hands-on campaign management and ongoing optimisation across Google, Meta, or LinkedIn.",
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
  const faqJsonLd = getFaqJsonLd(STORIES_FAQ);
  const storiesWithImages = CLIENT_STORIES.map((story) => ({
    ...story,
    imageSrc: findStoryImage(story.slug),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 01 · HERO */}
      <section className="bg-[#FFFFFF] pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Client Stories
            </span>
            <h1 className="font-editorial mt-3 text-[34px] font-bold leading-[1.15] tracking-tight text-[#1D1D1F] sm:text-[50px]">
              Behind every enquiry is a buying decision.
            </h1>
            <p className="mt-5 text-[17px] leading-[1.6] text-[#6E6E73] sm:text-[18px]">
              Different businesses. Different customer questions. See how
              aligning your message, website, and follow-up changes how
              customers choose you.
            </p>
          </div>

          {/* Quick Jump Links */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {storiesWithImages.map((story) => (
              <a
                key={story.id}
                href={`#${story.slug}`}
                className="inline-flex min-h-[38px] items-center rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-1.5 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
              >
                {story.clientName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · CLIENT STORIES */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-6 lg:px-8">
          {storiesWithImages.map((story, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={story.id}
                id={story.slug}
                className="scroll-mt-24 rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 sm:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        {story.tag}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                        {story.category}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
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

                    <h2 className="font-editorial mt-2 text-2xl font-bold leading-snug text-[#1D1D1F] sm:text-3xl">
                      {story.question}
                    </h2>

                    {/* Mobile Image Placement */}
                    {story.imageSrc && (
                      <div className="mt-5 overflow-hidden rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] lg:hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={story.imageSrc}
                          alt={story.imageAlt}
                          width={800}
                          height={600}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="mt-5 space-y-5 text-base leading-[1.6] text-[#6E6E73]">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                          The Situation
                        </div>
                        <p className="mt-1.5">{story.challenge}</p>
                      </div>

                      <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4 sm:p-5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                          What I Changed
                        </div>
                        <p className="mt-1.5 text-[#1D1D1F]/90">
                          {story.approach}
                        </p>
                      </div>

                      {/* Outcome rendered visibly on both mobile and desktop */}
                      <div className="border-l-2 border-[#0071E3] pl-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                          Key Commercial Shift
                        </div>
                        <p className="mt-1 font-medium text-[#1D1D1F]">
                          {story.outcome}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 border-t border-[#D2D2D7]/80 pt-4 text-xs font-medium text-[#6E6E73]">
                      {story.focusAreas}
                    </p>
                  </div>

                  {/* Desktop Image Column */}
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
                          width={800}
                          height={600}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[4/3] flex-col justify-between rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-7">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                          Key Commercial Shift
                        </div>
                        <p className="font-editorial text-xl font-semibold leading-snug text-[#1D1D1F]">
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
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Common Questions
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
              Questions business owners ask
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion faqs={STORIES_FAQ} />
          </div>
        </div>
      </section>

      {/* 04 · FINAL CONVERSION BLOCK */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <h2 className="font-editorial text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
            Where are you losing potential customers?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
            Maybe it happens before they enquire. Maybe it happens after you
            send a quotation. Tell me what your customers are asking and how
            you currently reply, and we will look at what to check next.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <Link
              href="/#lets-talk"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-8 py-3.5 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5]"
            >
              Book a Free Call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-xs font-medium text-[#6E6E73]">
              A quick 15-minute intro call with Tishan. No obligation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
