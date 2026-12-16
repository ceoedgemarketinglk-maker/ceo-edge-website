import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  ShieldCheck,
  Target,
} from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import MarketingLeakAudit from "@/components/MarketingLeakAudit";
import InquirySection from "@/components/InquirySection";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "About Tishan Samaranayake | Founder of CEO Edge Marketing | Sri Lanka",
  description:
    "Meet Tishan Samaranayake (MBA, CIM, SLIM), founder of CEO Edge Marketing and Visiting Lecturer in Digital Marketing. Strategy before spending, clarity before scaling.",
  path: "/about/",
});

const CLIENT_LOGOS = [
  { name: "KeepUp Elevators", slug: "keepup-elevators" },
  { name: "CEO Global", slug: "ceo-global" },
  { name: "Matha Land Solutions", slug: "matha-land-solutions" },
  { name: "Senodha Foods", slug: "senodha-foods" },
  { name: "Dilcia Homemade Sweet Bakes", slug: "dilcia-homemade-sweet-bakes" },
  { name: "Aparakka Products", slug: "aparakka-products" },
  { name: "Nenasala Peradeniya", slug: "nenasala-peradeniya" },
  { name: "SupplementShop", slug: "supplementshop" },
];

const FEATURED_ABOUT_STORIES = [
  {
    id: "aparakka-products",
    slug: "aparakka-products",
    category: "Food & Consumer Products",
    clientName: "Aparakka Products",
    challenge:
      "Shoppers browsing crowded spice shelves hesitate over mass-produced packets because they cannot tell which brand uses genuine homemade ingredients.",
    approach:
      "We centered positioning around authentic homemade purity and connected everyday recipe storytelling directly to a smooth WhatsApp ordering flow.",
    outcome:
      "Clear differentiation around homemade quality that builds household trust and drives repeat direct orders.",
    imageAlt:
      "A home cook checks her phone while preparing curry beside a packet of Aparakka spices.",
  },
  {
    id: "keepup-elevators",
    slug: "keepup-elevators",
    category: "Elevators & Engineering",
    clientName: "KeepUp Elevators",
    challenge:
      "When homeowners enquire from basic ads, vague lead forms leave the sales team guessing about space and feasibility, turning calls into price debates.",
    approach:
      "We introduced qualifying questions on Meta lead forms and landing pages so the team can educate homeowners and prepare accurate quotes before site visits.",
    outcome:
      "Better informed enquiries where the team can guide families early and deliver accurate quotations.",
    imageAlt:
      "A man and his mother look towards the staircase as they discuss installing a home lift.",
  },
];

const CREDENTIALS = [
  {
    label: "Academic & Industry Teaching",
    title: "Visiting Lecturer at IMBS Campus",
    detail:
      "Guiding Diploma in Business Management students through practical digital marketing strategy. I bring real Sri Lankan and international campaign examples into the classroom so students learn how customer journeys, paid media, SEO, and funnels turn attention into business growth.",
    icon: Briefcase,
  },
  {
    label: "Postgraduate Leadership",
    title: "Master of Business Administration (MBA)",
    detail:
      "University of Colombo. Grounding every marketing decision in commercial margins, unit economics, and sustainable business growth.",
    icon: GraduationCap,
  },
  {
    label: "Academic Foundation",
    title: "Bachelor's Degree in Management & Marketing",
    detail:
      "University of Sri Jayewardenepura. Building a strong foundation in consumer behaviour, brand positioning, and structured market research.",
    icon: BookOpen,
  },
  {
    label: "Professional Standing",
    title: "CIM & SLIM Professional Member",
    detail:
      "Chartered Institute of Marketing (UK) and Sri Lanka Institute of Marketing. Upholding international strategic standards across every client engagement.",
    icon: Award,
  },
];

const OUTCOME_CAPABILITIES = [
  {
    step: "01",
    title: "Understand Why Customers Choose or Hesitate",
    description:
      "Positioning, customer research, offer development, and customer journey strategy before you scale ad spend.",
    outcome: "A clearer reason for customers to choose you.",
    points: [
      "Messaging written in everyday buyer language",
      "Offer structure that filters out low intent price shoppers",
      "Aligned journey from first ad click to WhatsApp reply",
    ],
  },
  {
    step: "02",
    title: "Attract the Right People",
    description:
      "Focused campaigns across Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads, and SEO built around real buyer intent.",
    outcome: "More relevant visibility and qualified opportunities.",
    points: [
      "Google Search and Performance Max for active demand",
      "Meta and TikTok creative direction built for trust",
      "LinkedIn targeting for B2B and high value services",
    ],
  },
  {
    step: "03",
    title: "Turn Interest Into Business Opportunities",
    description:
      "Website optimization, conversion tracking, analytics, and practical lead management so enquiries do not slip away.",
    outcome: "Better visibility into what generates enquiries and sales.",
    points: [
      "Clean conversion tracking via Google Tag Manager and GA4",
      "Landing page refinements that remove friction for buyers",
      "Simple lead handling habits so warm enquiries get fast replies",
    ],
  },
];

const COMMITMENTS = [
  {
    title: "Direct access to the strategist",
    description:
      "You work directly with Tishan from your first conversation through strategy, execution, and reviews. Your business is never handed off to junior account staff.",
    icon: ShieldCheck,
  },
  {
    title: "Strategy before execution",
    description:
      "We identify what is actually holding back conversions before recommending ad channels, budgets, or new campaigns.",
    icon: Compass,
  },
  {
    title: "Business focused measurement",
    description:
      "We look beyond impressions and clicks to enquiry quality, customer acquisition cost, and real commercial outcomes.",
    icon: Target,
  },
];

function findAssetFile(folder: "logos" | "stories", slug: string): string | null {
  const extensions = ["webp", "png", "jpg", "jpeg", "svg"];
  for (const ext of extensions) {
    const filePath = path.join(
      process.cwd(),
      "public",
      "images",
      folder,
      `${slug}.${ext}`
    );
    if (fs.existsSync(filePath)) {
      return `/images/${folder}/${slug}.${ext}`;
    }
  }
  return null;
}

export default function AboutPage() {
  const logosWithStatus = CLIENT_LOGOS.map((client) => ({
    ...client,
    logoSrc: findAssetFile("logos", client.slug),
  }));

  const featuredStories = FEATURED_ABOUT_STORIES.map((story) => ({
    ...story,
    imageSrc: findAssetFile("stories", story.slug),
  }));

  return (
    <>
      <style>{`
        @keyframes clientLogoScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-client-logos {
          display: flex;
          width: max-content;
          animation: clientLogoScroll 28s linear infinite;
        }
        .animate-client-logos:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 1: PROBLEM FIRST HERO */}
      <section className="bg-[#FFFFFF] pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-editorial text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
                Your business doesn&apos;t always need more marketing.
                Sometimes, it needs better marketing decisions.
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-[#6E6E73]">
                If you&apos;re investing in advertising, generating enquiries, or
                driving website traffic but still struggling to turn that
                activity into customers, there may be something in your
                marketing journey that needs attention.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#1D1D1F]/90">
                I&apos;m{" "}
                <span className="font-semibold text-[#1D1D1F]">
                  {SITE_CONFIG.founderName}
                </span>
                , founder of{" "}
                <span className="font-semibold text-[#1D1D1F]">
                  {SITE_CONFIG.brandName}
                </span>
                . I help business owners identify what&apos;s holding their
                growth back and build practical marketing strategies that
                connect the right customers with their business.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#lets-talk"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-4 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#005BB5]"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#marketing-leak-audit"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-4 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
                >
                  Explore How I Work
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "MBA (University of Colombo)",
                  "BSc Marketing",
                  "CIM & SLIM Member",
                  "Visiting Lecturer • IMBS Campus",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3 py-1 text-xs font-medium text-[#1D1D1F]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <FounderPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE STORY BEHIND CEO EDGE & AD SPEND PROOF */}
      <section className="border-y border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            The Story Behind CEO Edge
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold leading-snug text-[#1D1D1F] sm:text-4xl">
            I started noticing a pattern. Good businesses were working hard,
            but their marketing wasn&apos;t working together.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            <p>
              A business owner would invest in advertising. Someone else would
              manage social media. A website would be built. Reports would
              arrive every month. Yet when you asked a simple question, &ldquo;How
              many customers did all this actually bring into the
              business?&rdquo;, the answer wasn&apos;t always clear.
            </p>
            <p>
              I realised the problem was often bigger than a single ad
              campaign. Often the offer wasn&apos;t clear, the website
              wasn&apos;t helping visitors decide, or the right people saw the
              ads but the follow up process didn&apos;t turn interest into
              customers.
            </p>
            <p className="font-medium text-[#1D1D1F]">
              I founded CEO Edge Marketing around a simple belief: strategy
              before spending, and clarity before scaling. Businesses deserve to
              understand their marketing, know where their money is going, and
              make decisions based on what actually moves growth forward.
            </p>
          </div>

          {/* Hands On Ad Spend Strip */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {/* Meta / Facebook */}
            <div className="flex items-center gap-4 rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0071E3]/10 text-[#0071E3]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-current"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </div>
              <div>
                <div className="font-editorial text-2xl font-bold text-[#1D1D1F]">
                  $4,000+
                </div>
                <div className="text-xs font-medium text-[#6E6E73]">
                  Meta &amp; Facebook Ad Spend
                </div>
              </div>
            </div>

            {/* Google Ads */}
            <div className="flex items-center gap-4 rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0071E3]/10 text-[#0071E3]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
              </div>
              <div>
                <div className="font-editorial text-2xl font-bold text-[#1D1D1F]">
                  $8,000+
                </div>
                <div className="text-xs font-medium text-[#6E6E73]">
                  Google Ads Spend Managed
                </div>
              </div>
            </div>

            {/* LinkedIn Ads */}
            <div className="flex items-center gap-4 rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0071E3]/10 text-[#0071E3]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-current"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </div>
              <div>
                <div className="font-editorial text-2xl font-bold text-[#1D1D1F]">
                  $4,000+
                </div>
                <div className="text-xs font-medium text-[#6E6E73]">
                  LinkedIn B2B Ad Spend
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE MARKETING LEAK AUDIT */}
      <section
        id="marketing-leak-audit"
        className="scroll-mt-20 bg-[#FFFFFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Interactive Self Check
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              The Marketing Leak Audit
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              Before spending more on ads, click the stage below that sounds
              most like your business right now to see where enquiries usually
              slip away.
            </p>
          </div>

          <MarketingLeakAudit />
        </div>
      </section>

      {/* SECTION 4: HOW I HELP BUSINESSES (OUTCOME FOCUSED) */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                How I Help Businesses
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                Three problems we solve together.
              </h2>
            </div>
            <a
              href="/solutions/customer-journey-strategy/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              Explore all solutions
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {OUTCOME_CAPABILITIES.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1D1D1F]">
                    Step {pillar.step}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
                    {pillar.description}
                  </p>

                  <div className="mt-5 rounded-2xl border border-[#0071E3]/20 bg-[#0071E3]/6 p-3.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#0071E3]">
                      Business Outcome
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#1D1D1F]">
                      {pillar.outcome}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-[#D2D2D7] pt-5">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#1D1D1F]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: BEHIND THE STRATEGY — CREDENTIALS & CLIENT LOGOS */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Background &amp; Industry Experience
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Behind the strategy is a person who understands the business.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
              From established brands to growing businesses, my work has
              involved understanding different industries, customer
              behaviours, and the practical challenges owners face when trying to
              grow.
            </p>
          </div>

          {/* Horizontal Client Logos Strip (Full Color, Borderless) */}
          <div className="relative mt-12 overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FFFFFF] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FFFFFF] to-transparent"
            />

            <div className="animate-client-logos items-center gap-12">
              {[...logosWithStatus, ...logosWithStatus].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex h-20 shrink-0 items-center justify-center px-2"
                >
                  {client.logoSrc ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={client.logoSrc}
                      alt={`${client.name} logo`}
                      className="max-h-14 w-auto max-w-[165px] rounded-lg object-contain transition-transform duration-200 hover:scale-105"
                    />
                  ) : (
                    <span className="font-editorial text-base font-semibold tracking-tight text-[#1D1D1F]/80">
                      {client.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Credentials & Lecturing Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {CREDENTIALS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] text-[#0071E3]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-5 text-xl font-semibold text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: REAL BUSINESS STORIES (CONCISE COPY + BOTTOM IMAGE) */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Real Business Stories
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                What happens when we fix the customer journey first.
              </h2>
            </div>
            <a
              href="/stories/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              Read all client stories
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1D1D1F]">
                    {story.category}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#1D1D1F]">
                    {story.clientName}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                        The Challenge
                      </div>
                      <p className="mt-1 leading-relaxed text-[#6E6E73]">
                        {story.challenge}
                      </p>
                    </div>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                        Strategy &amp; Approach
                      </div>
                      <p className="mt-1 leading-relaxed text-[#6E6E73]">
                        {story.approach}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                        What Changed
                      </div>
                      <p className="mt-1 leading-relaxed text-[#1D1D1F]/90">
                        {story.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Visual Anchor */}
                {story.imageSrc && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={story.imageSrc}
                      alt={story.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY WORK DIRECTLY WITH ME */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Why Work Directly With Me
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Not another agency telling you to spend more.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              At CEO Edge Marketing, the first conversation isn&apos;t about how
              much you should spend on advertising. It&apos;s about
              understanding your business, your customers, and what&apos;s
              currently preventing your marketing from delivering the value you
              expect.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] text-[#0071E3]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-editorial mt-5 text-xl font-semibold text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: LET'S TALK */}
      <InquirySection />
    </>
  );
}
