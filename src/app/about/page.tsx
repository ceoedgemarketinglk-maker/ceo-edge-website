import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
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
import { CLIENT_STORIES } from "@/data/stories";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "About Tishan Samaranayake | Founder of CEO Edge Marketing | Sri Lanka",
  description:
    "Meet Tishan Samaranayake (MBA, BSc Marketing (Sp.), CIM, SLIM), founder of CEO Edge Marketing and Visiting Lecturer in Digital Marketing. Strategy before spending, clarity before scaling.",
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

const FEATURED_STORY_SLUGS = ["aparakka-products", "keepup-elevators"];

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
    title: "BSc Marketing (Sp.)",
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
      "Offer structure that filters out low-intent price shoppers",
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
      "LinkedIn targeting for B2B and high-value services",
    ],
  },
  {
    step: "03",
    title: "Turn Interest Into Business Opportunities",
    description:
      "Website optimisation, conversion tracking, analytics, and practical lead management so enquiries do not slip away.",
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
      "I identify what is actually holding back conversions before recommending ad channels, budgets, or new campaigns.",
    icon: Compass,
  },
  {
    title: "Business-focused measurement",
    description:
      "I look beyond impressions and clicks to enquiry quality, customer acquisition cost, and real commercial outcomes.",
    icon: Target,
  },
];

function findAssetFile(
  folder: "logos" | "stories",
  slug: string
): string | null {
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

  const featuredStories = FEATURED_STORY_SLUGS.map((slug) =>
    CLIENT_STORIES.find((story) => story.slug === slug)
  )
    .filter((story): story is NonNullable<typeof story> => Boolean(story))
    .map((story) => ({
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
        }
        @media (prefers-reduced-motion: no-preference) {
          .animate-client-logos {
            animation: clientLogoScroll 28s linear infinite;
          }
          .animate-client-logos:hover {
            animation-play-state: paused;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-client-logos {
            width: 100%;
            flex-wrap: wrap;
            justify-content: center;
          }
          .animate-client-logos .duplicate-logo {
            display: none;
          }
        }
      `}</style>

      {/* SECTION 1: PROBLEM-FIRST HERO */}
      <section className="bg-[#FFFFFF] pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-editorial text-[34px] font-bold leading-[1.15] tracking-tight text-[#1D1D1F] sm:text-[48px] sm:leading-[1.13]">
                Your business doesn&apos;t always need more marketing.
                Sometimes, it needs better marketing decisions.
              </h1>

              <p className="mt-5 text-[17px] leading-[1.6] text-[#6E6E73] sm:text-[18px]">
                If you&apos;re investing in advertising, generating enquiries,
                or driving website traffic but still struggling to turn that
                activity into customers, there may be something in your
                marketing journey that needs attention.
              </p>

              <p className="mt-4 text-base leading-[1.6] text-[#1D1D1F]/90">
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

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#lets-talk"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5]"
                >
                  Book a Free Call
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#how-i-help"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 px-3 py-2 text-base font-semibold text-[#0071E3] transition-colors hover:text-[#005BB5]"
                >
                  Explore How I Work
                </a>
              </div>

              <p className="mt-6 text-xs font-medium text-[#6E6E73]">
                {SITE_CONFIG.founderCredentials} · Visiting Lecturer, IMBS
                Campus
              </p>
            </div>

            <div className="lg:col-span-5">
              <FounderPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE STORY BEHIND CEO EDGE & MONTHLY AD SPEND PROOF */}
      <section className="border-y border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            The Story Behind CEO Edge
          </span>
          <h2 className="font-editorial mt-2 text-[28px] font-bold leading-snug text-[#1D1D1F] sm:text-[36px]">
            I started noticing a pattern. Good businesses were working hard,
            but their marketing wasn&apos;t working together.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-[1.65] text-[#6E6E73] sm:text-[17px]">
            <p>
              A business owner would invest in advertising. Someone else would
              manage social media. A website would be built. Reports would
              arrive every month. Yet when you asked a simple question,
              &ldquo;How many customers did all this actually bring into the
              business?&rdquo;, the answer wasn&apos;t always clear.
            </p>
            <p>
              I realised the problem was often bigger than a single ad campaign.
              Often the offer wasn&apos;t clear, the website wasn&apos;t helping
              visitors decide, or the right people saw the ads but the follow-up
              process didn&apos;t turn interest into customers.
            </p>
            <p className="font-medium text-[#1D1D1F]">
              I founded CEO Edge Marketing around a simple belief: strategy
              before spending, and clarity before scaling. Businesses deserve to
              understand their marketing, know where their money is going, and
              make decisions based on what actually moves growth forward.
            </p>
          </div>

          {/* Hands-On Monthly Ad Spend Strip */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {/* Meta / Facebook */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </div>
              <div>
                <div className="font-editorial text-xl font-bold text-[#1D1D1F]">
                  $4,000+ <span className="text-sm font-medium text-[#6E6E73]">/ mo</span>
                </div>
                <div className="text-xs font-medium text-[#6E6E73]">
                  Monthly Meta Ads Spend Managed
                </div>
              </div>
            </div>

            {/* Google Ads */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
              </div>
              <div>
                <div className="font-editorial text-xl font-bold text-[#1D1D1F]">
                  $8,000+ <span className="text-sm font-medium text-[#6E6E73]">/ mo</span>
                </div>
                <div className="text-xs font-medium text-[#6E6E73]">
                  Monthly Google Ads Spend Managed
                </div>
              </div>
            </div>

            {/* LinkedIn Ads */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </div>
              <div>
                <div className="font-editorial text-xl font-bold text-[#1D1D1F]">
                  $4,000+ <span className="text-sm font-medium text-[#6E6E73]">/ mo</span>
                </div>
                <div className="text-xs font-medium text-[#6E6E73]">
                  Monthly LinkedIn B2B Spend Managed
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE MARKETING LEAK AUDIT */}
      <section
        id="marketing-leak-audit"
        className="scroll-mt-20 bg-[#FFFFFF] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Interactive Self-Check
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
              The Marketing Leak Audit
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
              Before spending more on ads, select the stage below that sounds
              most like your business right now to see where enquiries usually
              slip away.
            </p>
          </div>

          <MarketingLeakAudit />
        </div>
      </section>

      {/* SECTION 4: HOW I HELP BUSINESSES */}
      <section
        id="how-i-help"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                How I Help Businesses
              </span>
              <h2 className="font-editorial mt-2 text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
                Three problems we solve together.
              </h2>
            </div>
            <Link
              href="/solutions/customer-journey-strategy/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              Explore all solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {OUTCOME_CAPABILITIES.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                    Step {pillar.step}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-[#6E6E73]">
                    {pillar.description}
                  </p>

                  <div className="mt-5 border-l-2 border-[#0071E3] pl-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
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
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1D1D1F]"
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
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Background &amp; Industry Experience
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
              Behind the strategy is a person who understands the business.
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#6E6E73]">
              From established brands to growing businesses, my work has
              involved understanding different industries, customer behaviours,
              and the practical challenges owners face when trying to grow.
            </p>
          </div>

          {/* Horizontal Client Logos Strip */}
          <div className="relative mt-10 overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FFFFFF] to-transparent sm:w-16"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FFFFFF] to-transparent sm:w-16"
            />

            <div className="animate-client-logos items-center gap-12">
              {logosWithStatus.map((client) => (
                <div
                  key={client.slug}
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

              {/* Duplicate set strictly for continuous marquee, hidden from screen readers */}
              {logosWithStatus.map((client) => (
                <div
                  key={`${client.slug}-dup`}
                  aria-hidden="true"
                  className="duplicate-logo flex h-20 shrink-0 items-center justify-center px-2"
                >
                  {client.logoSrc ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={client.logoSrc}
                      alt=""
                      className="max-h-14 w-auto max-w-[165px] rounded-lg object-contain"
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
                  className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-7"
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
                  <p className="mt-2.5 text-base leading-[1.6] text-[#6E6E73]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: REAL BUSINESS STORIES (SOURCED FROM @/data/stories) */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Real Business Stories
              </span>
              <h2 className="font-editorial mt-2 text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
                What happens when we fix the customer journey first.
              </h2>
            </div>
            <Link
              href="/stories/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              Read all client stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                    {story.category}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-bold text-[#1D1D1F]">
                    {story.clientName}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        The Challenge
                      </div>
                      <p className="mt-1 leading-relaxed text-[#6E6E73]">
                        {story.challenge}
                      </p>
                    </div>

                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                        Strategy &amp; Approach
                      </div>
                      <p className="mt-1 leading-relaxed text-[#6E6E73]">
                        {story.approach}
                      </p>
                    </div>

                    <div className="border-l-2 border-[#0071E3] pl-3.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                        What Changed
                      </div>
                      <p className="mt-1 font-medium leading-relaxed text-[#1D1D1F]">
                        {story.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <Link
                    href={`/stories/#${story.slug}`}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
                  >
                    Read full story
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {story.imageSrc && (
                    <div className="mt-3 overflow-hidden rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={story.imageSrc}
                        alt={story.imageAlt}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY WORK DIRECTLY WITH ME */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Why Work Directly With Me
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-bold text-[#1D1D1F] sm:text-[36px]">
              Not another agency telling you to spend more.
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
              At CEO Edge Marketing, the first conversation isn&apos;t about how
              much you should spend on advertising. It&apos;s about
              understanding your business, your customers, and what&apos;s
              currently preventing your marketing from delivering the value you
              expect.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] text-[#0071E3]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-editorial mt-5 text-xl font-semibold text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.6] text-[#6E6E73]">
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
