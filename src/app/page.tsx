import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Quote,
  Sparkles,
  Users,
  Compass,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import CustomerCheck from "@/components/CustomerCheck";
import InquirySection from "@/components/InquirySection";
import {
  CLIENT_QUOTES,
  CLIENT_STORIES,
  CREDIBILITY_BRANDS,
} from "@/data/stories";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "CEO Edge Marketing | Human-First Marketing Strategy by Tishan Samaranayake",
  description:
    "Founder-led marketing strategy and customer-acquisition consultancy in Sri Lanka serving local SMEs and global businesses via Google, Meta, and LinkedIn.",
  path: "/",
});

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Understand Your Customer",
    description:
      "Who buys from you, why they hesitate, and what genuinely makes them feel confident saying yes.",
    icon: Users,
  },
  {
    step: "02",
    title: "Meet Them Where They Already Are",
    description:
      "Google when they are actively searching, Meta for everyday discovery, and LinkedIn for business decision-makers.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Build Trust Before Asking for the Sale",
    description:
      "Clear messaging, honest offers, and a smooth website and WhatsApp experience that respects their intelligence.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "Bring Them Onboard & Keep Growing",
    description:
      "Simple, human follow-up habits so genuine inquiries turn into paying, repeat customers.",
    icon: TrendingUp,
  },
];

const START_OPTIONS = [
  {
    badge: "Step 1",
    title: "Free 15-Minute Intro Chat",
    summary:
      "Tell me about your business, what you've tried so far, and where things feel stuck—zero sales pressure.",
    points: [
      "Friendly 1-on-1 call or WhatsApp chat directly with Tishan",
      "Honest feedback on whether we're even the right fit",
      "Leave with clarity on your next move, even if we don't work together",
    ],
    ctaLabel: "Book a Friendly Intro Chat",
    highlighted: false,
  },
  {
    badge: "Step 2 • Most Popular Start",
    title: "Paid Customer Journey Strategy Session",
    summary:
      "A focused 60–75 minute working session where we map your buyers, spot where you're losing sales, and build a plain-English 90-day plan.",
    points: [
      "Deep review of your messaging, website, ads, and WhatsApp flow",
      "Clear 90-day priority plan written in everyday business English",
      "100% credited if we work together monthly afterward",
    ],
    ctaLabel: "Ask About a Strategy Session",
    highlighted: true,
  },
  {
    badge: "Step 3",
    title: "Ongoing Growth Partnership",
    summary:
      "Hands-on strategy and execution across Google, Meta, and LinkedIn tailored cleanly to your business stage and pace.",
    points: [
      "Direct personal guidance from Tishan—never passed to junior staff",
      "Clear weekly & monthly progress in real business terms",
      "Flexible scope built around your real margins and capacity",
    ],
    ctaLabel: "Explore Ongoing Partnership",
    highlighted: false,
  },
];

export default function HomePage() {
  return (
    <>
      {/* CHAPTER 1: HERO */}
      <section className="relative overflow-hidden bg-[#FAF9F6] pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD3] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#1E4D4B] shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#C86D2D]" />
                CEO EDGE MARKETING • LED BY TISHAN SAMARANAYAKE
              </p>

              <h1 className="font-editorial mt-5 text-3xl font-semibold leading-[1.16] tracking-tight text-[#162032] sm:text-5xl">
                Running ads is easy. Getting the right customers to trust you
                and buy is where strategy matters.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A5568]">
                Hi, I&apos;m Tishan. I work directly with growing businesses in
                Sri Lanka and worldwide to understand your customers, map their
                buying journey, and bring them onboard—using Google, Meta, and
                LinkedIn the right way.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#lets-talk"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#AD5B22]"
                >
                  Start a Friendly Conversation
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#customer-check"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#162032]/20 bg-white px-6 py-4 text-sm font-semibold text-[#162032] transition-colors hover:border-[#1E4D4B] hover:bg-[#F3EFE7]"
                >
                  Take the 60-Second Customer Check
                </a>
              </div>

              <p className="mt-5 text-xs font-medium text-[#4A5568]">
                Colombo, Sri Lanka — Partnering with local SMEs &amp; global
                businesses worldwide.
              </p>
            </div>

            {/* Right Visual: Founder Portrait */}
            <div className="lg:col-span-5">
              <FounderPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: THE HONEST TRUTH (EMPATHY SECTION) */}
      <section className="border-y border-[#E6DFD3] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#C86D2D]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
            The Honest Truth
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold leading-snug text-[#162032] sm:text-4xl">
            You already know your business is good. So why isn&apos;t marketing
            bringing steady customers?
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4A5568] sm:text-lg">
            <p>
              Most business owners I speak with have already tried boosting
              posts on Facebook, hiring an agency that sends colourful monthly
              reports, or paying for ads that bring plenty of likes and random
              &ldquo;price?&rdquo; messages—yet very few real customers.
            </p>
            <p>
              It happens because almost everyone jumps straight to buying ads
              while skipping the real step: understanding how your buyers
              actually think, what makes them hesitate, and what builds enough
              trust for them to buy from you.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: INTERACTIVE 60-SECOND CHECK */}
      <section
        id="customer-check"
        className="scroll-mt-20 bg-[#FAF9F6] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E4D4B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E4D4B]">
              <Sparkles className="h-3.5 w-3.5" />
              60-Second Self Check
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#162032] sm:text-4xl">
              Where are you losing customers right now?
            </h2>
            <p className="mt-3 text-base text-[#4A5568]">
              Pick the statement that sounds most like your business today for a
              clear, plain-English recommendation.
            </p>
          </div>

          <CustomerCheck />
        </div>
      </section>

      {/* CHAPTER 4: 4-STEP CUSTOMER JOURNEY APPROACH */}
      <section
        id="how-we-work"
        className="scroll-mt-20 border-t border-[#E6DFD3] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#C86D2D]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
                How We Work
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#162032] sm:text-4xl">
                Our 4-step customer journey approach
              </h2>
              <p className="mt-3 text-base text-[#4A5568]">
                Calm, practical steps built around how real people decide to
                trust a business and spend their money.
              </p>
            </div>
            <Link
              href="/solutions/customer-journey-strategy/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D4B] hover:text-[#C86D2D]"
            >
              See our full strategy process
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col rounded-3xl border border-[#E6DFD3] bg-[#FAF9F6] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#C86D2D] shadow-2xs ring-1 ring-[#E6DFD3]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-editorial text-2xl font-semibold text-[#1E4D4B]/30">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-5 text-xl font-semibold text-[#162032]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER 5: REAL BUSINESSES & FOUNDER CREDIBILITY */}
      <section className="border-t border-[#E6DFD3] bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Credibility Strip */}
          <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 text-center shadow-2xs sm:p-8">
            <p className="text-sm leading-relaxed text-[#4A5568]">
              Strategic experience across growing Sri Lankan SMEs &amp;
              recognized brands including{" "}
              <span className="font-semibold text-[#162032]">
                {CREDIBILITY_BRANDS.slice(0, -1).join(", ")}, and{" "}
                {CREDIBILITY_BRANDS[CREDIBILITY_BRANDS.length - 1]}
              </span>
              .
            </p>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#1E4D4B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E4D4B]">
                Client Stories
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#162032] sm:text-4xl">
                Real businesses. Practical shifts.
              </h2>
            </div>
            <Link
              href="/stories/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D2D] hover:text-[#AD5B22]"
            >
              Read all client stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 3 Customer Journey Story Cards */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {CLIENT_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F3EFE7] px-3 py-1 text-xs font-semibold text-[#1E4D4B]">
                    {story.category}
                  </span>
                </div>
                <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#162032]">
                  {story.clientName}
                </h3>

                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#C86D2D]">
                      The Challenge
                    </div>
                    <p className="mt-1 leading-relaxed text-[#4A5568]">
                      {story.challenge}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#1E4D4B]">
                      How We Approached the Customer
                    </div>
                    <p className="mt-1 leading-relaxed text-[#4A5568]">
                      {story.approach}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9F6] p-3.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#162032]">
                      What Changed
                    </div>
                    <p className="mt-1 leading-relaxed text-[#162032]/90">
                      {story.outcome}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Real Client Quotes: Salon Rich & Aparakka Products */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CLIENT_QUOTES.map((item) => (
              <blockquote
                key={item.id}
                className="relative flex flex-col justify-between rounded-3xl border border-[#E6DFD3] bg-[#FFFFFF] p-7 shadow-2xs"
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
        </div>
      </section>

      {/* CHAPTER 6: APPROACHABLE WAYS TO START */}
      <section className="border-t border-[#E6DFD3] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#C86D2D]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
              Clear, Honest Starting Points
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#162032] sm:text-4xl">
              No heavy agency ego. Start at the stage your business is in.
            </h2>
            <p className="mt-3 text-base text-[#4A5568]">
              You never have to sign a complicated long-term contract just to
              get sensible advice.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {START_OPTIONS.map((option) => (
              <div
                key={option.title}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition-shadow ${
                  option.highlighted
                    ? "border-[#C86D2D] bg-[#FAF9F6] shadow-md ring-1 ring-[#C86D2D]/20"
                    : "border-[#E6DFD3] bg-white shadow-2xs"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      option.highlighted
                        ? "bg-[#C86D2D] text-white"
                        : "bg-[#F3EFE7] text-[#1E4D4B]"
                    }`}
                  >
                    {option.badge}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#162032]">
                    {option.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                    {option.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {option.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#162032]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D4B]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#lets-talk"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                    option.highlighted
                      ? "bg-[#C86D2D] text-white hover:bg-[#AD5B22]"
                      : "border border-[#162032]/20 bg-white text-[#162032] hover:bg-[#F3EFE7]"
                  }`}
                >
                  {option.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 7: ZERO-PRESSURE INQUIRY SECTION */}
      <InquirySection />
    </>
  );
}
