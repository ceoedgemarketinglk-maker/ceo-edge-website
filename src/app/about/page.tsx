import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe,
  GraduationCap,
  ShieldCheck,
  Target,
} from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import InquirySection from "@/components/InquirySection";
import { CREDIBILITY_BRANDS } from "@/data/stories";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "About Tishan Samaranayake | Founder of CEO Edge Marketing | Sri Lanka",
  description:
    "Meet Tishan Samaranayake (MBA, CIM, SLIM), founder of CEO Edge Marketing and Visiting Lecturer in Digital Marketing Strategy, helping Sri Lankan SMEs and global businesses grow with clarity.",
  path: "/about/",
});

const CREDENTIALS = [
  {
    label: "Academic & Industry Teaching",
    title: "Visiting Lecturer — Digital Marketing Strategy",
    detail:
      "IMBS Campus — teaching the DBM20902 Digital Marketing Strategy module for the Diploma in Business Management programme, covering customer journey mapping, Paid-Owned-Earned (POE) frameworks, content strategy, Google Ads, SEO, and CRM funnels.",
    icon: Briefcase,
  },
  {
    label: "Postgraduate Leadership",
    title: "Master of Business Administration (MBA)",
    detail:
      "University of Colombo — grounding every marketing decision in commercial margins, unit economics, and sustainable business growth.",
    icon: GraduationCap,
  },
  {
    label: "Academic Foundation",
    title: "Bachelor's Degree in Management & Marketing",
    detail:
      "University of Sri Jayewardenepura — building a strong foundation in consumer behavior, brand positioning, and structured market research.",
    icon: BookOpen,
  },
  {
    label: "Professional Standing",
    title: "CIM & SLIM Professional Member",
    detail:
      "Chartered Institute of Marketing (UK) & Sri Lanka Institute of Marketing — upholding international strategic standards across every client engagement.",
    icon: Award,
  },
];

const CORE_PILLARS = [
  {
    tag: "01 • Strategy First",
    title: "Customer Journey & Positioning",
    description:
      "Before spending a rupee or dollar on ads, we clarify who your ideal buyer is, what makes them hesitate, and how to make your offer the obvious, trusted choice.",
    points: [
      "Clear value propositions written in everyday customer language",
      "Offer structuring that filters out low-intent price shoppers",
      "Aligned messaging across your website, ads, and WhatsApp follow-up",
    ],
  },
  {
    tag: "02 • Precision Channels",
    title: "Google, Meta, LinkedIn & TikTok Ads",
    description:
      "Focused campaign architecture built around buyer intent—capturing active search demand on Google, building everyday trust on Meta, and reaching B2B decision-makers on LinkedIn.",
    points: [
      "Google Search, Performance Max & App Campaigns built for real leads",
      "Meta & TikTok creative direction focused on trust and conversion",
      "LinkedIn targeting tailored for high-value B2B and service contracts",
    ],
  },
  {
    tag: "03 • Measurable Systems",
    title: "SEO, Analytics & Conversion Flow",
    description:
      "Traffic means nothing if leads slip through the cracks. We connect search visibility, clean conversion tracking, and practical CRM habits so inquiries turn into revenue.",
    points: [
      "Technical & on-page SEO with Google Search Console visibility",
      "Accurate conversion tracking via Google Tag Manager & GA4",
      "Simple lead-handling workflows so serious inquiries get fast replies",
    ],
  },
];

const WORKING_PRINCIPLES = [
  {
    title: "Direct Founder Guidance—Never Passed Down",
    description:
      "When you work with CEO Edge Marketing, you speak directly with Tishan from your first call through strategy, execution, and weekly reviews—never handed off to junior account coordinators.",
    icon: ShieldCheck,
  },
  {
    title: "Local Roots With International Standards",
    description:
      "Based in Colombo and actively managing digital growth across both Sri Lankan SMEs and international businesses, bringing proven global practices to local market realities.",
    icon: Globe,
  },
  {
    title: "Plain-English Reporting Over Vanity Metrics",
    description:
      "You receive clear updates focused on inquiry quality, customer acquisition cost, and real sales progress rather than confusing spreadsheets padded with impressions.",
    icon: Target,
  },
  {
    title: "Calm, Step-by-Step Momentum",
    description:
      "No bloated retainers or rushed ad launches. We start with what moves the needle fastest for your current business stage and scale cleanly as results prove themselves.",
    icon: Compass,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* SECTION 1: EXECUTIVE HERO */}
      <section className="bg-[#FFFFFF] pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#1D1D1F]">
                <span className="h-2 w-2 rounded-full bg-[#0071E3]" />
                ABOUT THE FOUNDER • CEO EDGE MARKETING
              </p>

              <h1 className="font-editorial mt-5 text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
                Big-brand strategic rigor—delivered with calm, human-first
                clarity.
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-[#6E6E73]">
                I&apos;m{" "}
                <span className="font-semibold text-[#1D1D1F]">
                  {SITE_CONFIG.founderName}
                </span>
                . I founded{" "}
                <span className="font-semibold text-[#1D1D1F]">
                  {SITE_CONFIG.brandName}
                </span>{" "}
                to give business owners a direct, honest partner who
                understands both commercial strategy and hands-on performance
                marketing—without agency ego or wasted ad spend.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#lets-talk"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-4 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#005BB5]"
                >
                  Start a Conversation With Tishan
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-4 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
                >
                  Connect on LinkedIn
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "MBA (University of Colombo)",
                  "CIM & SLIM Member",
                  "Visiting Lecturer • IMBS Campus",
                  "Sri Lanka & Global Markets",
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

      {/* SECTION 2: FOUNDER STORY */}
      <section className="border-y border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            Why I Built CEO Edge Marketing
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold leading-snug text-[#1D1D1F] sm:text-4xl">
            Good businesses shouldn&apos;t lose customers because of confusing
            marketing.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            <p>
              Over years of working closely with business owners across Sri
              Lanka and international markets, I noticed the same frustrating
              pattern: capable founders with genuinely strong products or
              services were burning money on disconnected ads, trendy social
              posts, and agencies that cared more about monthly retainers than
              actual customer conversions.
            </p>
            <p>
              Most marketing fails not because the ad platform is broken, but
              because nobody paused to map the customer&apos;s real buying
              journey—what question brings them in, what doubt holds them back,
              and what proof gives them confidence to say yes.
            </p>
            <p className="font-medium text-[#1D1D1F]">
              CEO Edge Marketing was created to fix that: senior-level
              strategic thinking paired with disciplined execution across Google,
              Meta, LinkedIn, TikTok, and SEO—explained in clear language you
              can trust.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-[#6E6E73]">
              Experience spanning growing SMEs, corporate teams, and recognized
              organizations including{" "}
              <span className="font-semibold text-[#1D1D1F]">
                {CREDIBILITY_BRANDS.slice(0, -1).join(", ")}, and{" "}
                {CREDIBILITY_BRANDS[CREDIBILITY_BRANDS.length - 1]}
              </span>
              .
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: CREDENTIALS, LECTURING & ACADEMIC LEADERSHIP */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Background, Lecturing &amp; Credentials
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Academic depth, digital marketing lecturing, and everyday
              commercial practice.
            </h2>
            <p className="mt-3 text-base text-[#6E6E73]">
              Strategy works best when proven frameworks are both taught in
              the classroom and tested daily in live ad accounts, sales funnels,
              and real customer conversations.
            </p>
          </div>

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

      {/* SECTION 4: WHAT WE FOCUS ON */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Core Capabilities
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                Three connected parts of a healthy customer engine.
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
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1D1D1F]">
                    {pillar.tag}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#D2D2D7] pt-5">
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

      {/* SECTION 5: HOW WORKING TOGETHER FEELS */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Our Commitment
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              What you can expect when we work together.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {WORKING_PRINCIPLES.map((item) => {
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

      {/* SECTION 6: DIRECT CONVERSATION CTA */}
      <InquirySection />
    </>
  );
}
