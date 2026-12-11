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
  Globe,
  GraduationCap,
  ShieldCheck,
  Target,
} from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import InquirySection from "@/components/InquirySection";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "About Tishan Samaranayake | Founder of CEO Edge Marketing | Sri Lanka",
  description:
    "Meet Tishan Samaranayake (MBA, CIM, SLIM), founder of CEO Edge Marketing and Visiting Lecturer in Digital Marketing, helping Sri Lankan SMEs and global businesses grow with clarity.",
  path: "/about/",
});

const CLIENT_LOGOS = [
  { name: "OPPO", file: "oppo.png" },
  { name: "New Anthony's Farms", file: "new-anthonys-farms.png" },
  { name: "Edinborough", file: "edinborough.png" },
  { name: "Aparakka Products", file: "aparakka-products.png" },
  { name: "Salon Rich", file: "salon-rich.png" },
  { name: "AutoProMax", file: "autopromax.png" },
  { name: "Matha Land Solutions", file: "matha-land-solutions.png" },
];

const CREDENTIALS = [
  {
    label: "Academic & Industry Teaching",
    title: "Visiting Lecturer at IMBS Campus",
    detail:
      "Guiding Diploma in Business Management students through practical digital marketing strategy. I bring real Sri Lankan and international campaign examples into the classroom, helping students understand customer journeys, paid media, SEO, and how digital funnels turn attention into real business growth.",
    icon: Briefcase,
  },
  {
    label: "Postgraduate Leadership",
    title: "Master of Business Administration (MBA)",
    detail:
      "University of Colombo. Grounding every marketing decision in real commercial margins, unit economics, and sustainable business growth.",
    icon: GraduationCap,
  },
  {
    label: "Academic Foundation",
    title: "Bachelor's Degree in Management & Marketing",
    detail:
      "University of Sri Jayewardenepura. Building a strong foundation in consumer behavior, brand positioning, and structured market research.",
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

const CORE_PILLARS = [
  {
    tag: "01 • Strategy First",
    title: "Customer Journey & Positioning",
    description:
      "Before spending a rupee or dollar on ads, we clarify who your ideal buyer is, what makes them hesitate, and how to make your offer the obvious, trusted choice.",
    points: [
      "Clear value propositions written in everyday customer language",
      "Offer structuring that filters out low intent price shoppers",
      "Aligned messaging across your website, ads, and WhatsApp follow up",
    ],
  },
  {
    tag: "02 • Precision Channels",
    title: "Google, Meta, LinkedIn & TikTok Ads",
    description:
      "Focused campaign structure built around real buyer intent. We capture active search demand on Google, build everyday trust on Meta and TikTok, and reach business decision makers on LinkedIn.",
    points: [
      "Google Search, Performance Max & App Campaigns built for real leads",
      "Meta & TikTok creative direction focused on trust and conversion",
      "LinkedIn targeting tailored for high value B2B and service contracts",
    ],
  },
  {
    tag: "03 • Measurable Systems",
    title: "SEO, Analytics & Conversion Flow",
    description:
      "Traffic means nothing if leads slip through the cracks. We connect search visibility, clean conversion tracking, and practical CRM habits so inquiries turn into revenue.",
    points: [
      "Technical & on page SEO with Google Search Console visibility",
      "Accurate conversion tracking via Google Tag Manager & GA4",
      "Simple lead handling workflows so serious inquiries get fast replies",
    ],
  },
];

const WORKING_PRINCIPLES = [
  {
    title: "Direct Founder Guidance, Never Passed Down",
    description:
      "When you work with CEO Edge Marketing, you speak directly with Tishan from your first call through strategy, execution, and weekly reviews. Your account is never handed off to junior staff.",
    icon: ShieldCheck,
  },
  {
    title: "Local Roots With International Standards",
    description:
      "Based in Colombo and actively managing digital growth across both Sri Lankan SMEs and international businesses, bringing proven global practices to local market realities.",
    icon: Globe,
  },
  {
    title: "Plain English Reporting Over Vanity Metrics",
    description:
      "You receive clear updates focused on inquiry quality, customer acquisition cost, and real sales progress rather than confusing spreadsheets padded with impressions.",
    icon: Target,
  },
  {
    title: "Calm, Step by Step Momentum",
    description:
      "No bloated retainers or rushed ad launches. We start with what moves the needle fastest for your current business stage and scale cleanly as results prove themselves.",
    icon: Compass,
  },
];

export default function AboutPage() {
  const logosWithStatus = CLIENT_LOGOS.map((client) => {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "images",
      "logos",
      client.file
    );
    return {
      ...client,
      hasImage: fs.existsSync(logoPath),
    };
  });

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

      {/* SECTION 1: HERO */}
      <section className="bg-[#FFFFFF] pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-editorial text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
                Honest marketing strategy, built around how real people
                actually buy.
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-[#6E6E73]">
                Hi, I&apos;m{" "}
                <span className="font-semibold text-[#1D1D1F]">
                  {SITE_CONFIG.founderName}
                </span>
                . I started{" "}
                <span className="font-semibold text-[#1D1D1F]">
                  {SITE_CONFIG.brandName}
                </span>{" "}
                to give business owners a direct, honest partner who
                understands both business numbers and day to day digital
                marketing. When we work together, you deal directly with me
                from day one, with clear thinking and zero wasted ad spend.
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

      {/* SECTION 2: HORIZONTAL CLIENT LOGOS STRIP */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
            Experience Across Growing SMEs &amp; Recognized Brands
          </p>

          <div className="relative mt-6 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FFFFFF] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FFFFFF] to-transparent"
            />

            <div className="animate-client-logos items-center gap-6">
              {[...logosWithStatus, ...logosWithStatus].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex h-16 min-w-[175px] items-center justify-center rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] px-6 transition-colors hover:border-[#0071E3]/40 hover:bg-[#FFFFFF]"
                >
                  {client.hasImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={`/images/logos/${client.file}`}
                      alt={client.name}
                      className="max-h-9 w-auto object-contain grayscale opacity-80 transition-all hover:grayscale-0 hover:opacity-100"
                    />
                  ) : (
                    <span className="font-editorial text-sm font-semibold tracking-tight text-[#1D1D1F]/80">
                      {client.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FOUNDER STORY & AD SPEND MILESTONES */}
      <section className="border-y border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            My Story
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold leading-snug text-[#1D1D1F] sm:text-4xl">
            Good businesses shouldn&apos;t lose customers because of confusing
            marketing.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            <p>
              Over the past several years working with business owners in Sri
              Lanka and overseas, I kept seeing the same problem. Great
              businesses with genuinely good products were spending money on
              boosted posts, disconnected ads, and agencies that sent colourful
              reports instead of bringing real customers through the door.
            </p>
            <p>
              Most marketing fails because people jump straight into running ads
              without stopping to understand the buyer. What question are they
              asking? What makes them hesitate? What proof helps them trust you
              enough to buy?
            </p>
            <p className="font-medium text-[#1D1D1F]">
              I built CEO Edge Marketing to bridge that gap. I combine practical
              business strategy with hands on campaign management across
              Google, Meta, LinkedIn, TikTok, and SEO, explained in plain
              language that makes sense for your bottom line.
            </p>
          </div>

          {/* Hands-On Ad Spend Strip */}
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

      {/* SECTION 4: CREDENTIALS, LECTURING & ACADEMIC LEADERSHIP */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Background, Lecturing &amp; Credentials
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Academic depth, classroom teaching, and everyday commercial
              practice.
            </h2>
            <p className="mt-3 text-base text-[#6E6E73]">
              Strategy works best when proven marketing principles are both
              taught to future business leaders and tested daily in live ad
              accounts and real customer funnels.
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

      {/* SECTION 5: WHAT WE FOCUS ON */}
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

      {/* SECTION 6: HOW WORKING TOGETHER FEELS */}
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

      {/* SECTION 7: DIRECT CONVERSATION CTA */}
      <InquirySection />
    </>
  );
}
