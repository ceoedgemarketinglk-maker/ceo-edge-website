import type { Metadata } from "next";
import { ArrowRight, ChevronDown } from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import CustomerCheck from "@/components/CustomerCheck";
import InquirySection from "@/components/InquirySection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "CEO Edge Marketing | Marketing Strategy with Tishan Samaranayake",
  description:
    "Find out why customers hesitate and what to improve in your ads, website and follow up. Talk to Tishan Samaranayake at CEO Edge Marketing.",
  path: "/",
});

const HOW_I_WORK_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Find out what customers need and why they choose you.",
  },
  {
    step: "02",
    title: "Attract",
    description: "Reach the right people when your offer is relevant to them.",
  },
  {
    step: "03",
    title: "Convert",
    description: "Make it easy to ask a question, request a quote or book.",
  },
  {
    step: "04",
    title: "Improve",
    description:
      "See which enquiries turn into paid work and use that to guide your next move.",
  },
];

const SOLUTIONS_CARDS = [
  {
    title: "Customer Journey Strategy",
    description:
      "Find out why people hesitate and decide what to change first in your offer, website or follow up.",
    technicalLine: "Customer research · Positioning · Marketing strategy",
    href: "/solutions/customer-journey-strategy/",
  },
  {
    title: "Google Growth",
    description:
      "Help people find your business when they search for the products or services you offer.",
    technicalLine: "Google Ads · SEO · Conversion tracking",
    href: "/solutions/google-growth/",
  },
  {
    title: "Meta Growth",
    description:
      "Show people how your product or service fits their lives and give them a reason to come back.",
    technicalLine: "Facebook Ads · Instagram Ads · Retargeting",
    href: "/solutions/meta-growth/",
  },
  {
    title: "LinkedIn B2B",
    description:
      "Build credibility with the people who research, recommend and approve purchases for their business.",
    technicalLine: "LinkedIn Ads · B2B lead generation · Personal branding",
    href: "/solutions/linkedin-b2b/",
  },
];

const CLIENT_STORY_PROMPTS = [
  {
    client: "KeepUp Elevators",
    industry: "Elevators & Vertical Mobility",
    question:
      "How do homeowners and builders compare safety, shaft space, and maintenance before requesting an elevator site inspection?",
    focus:
      "Clear capacity comparisons and application guides that turn early research into qualified site visits.",
  },
  {
    client: "CEO Global",
    industry: "Accounting & Tax Advisory",
    question:
      "What reassures a business owner to trust an external firm with tax compliance, bookkeeping, and statutory filings?",
    focus:
      "Authority led positioning and structured service clarity that attract serious SME and corporate retainers.",
  },
  {
    client: "Matha Land Solutions",
    industry: "Land & Property Investment",
    question:
      "What does a land buyer need to verify about location, clear deeds, and neighborhood growth before booking a site visit?",
    focus:
      "Transparent plot details and location highlights that filter out casual browsers and bring serious buyers.",
  },
  {
    client: "Senodha Foods",
    industry: "B2B Beverage & Pantry Supply",
    question:
      "How do hotels, offices, and distributors evaluate bulk creamer, sugar packets, and mango or guava drink mixes before placing recurring orders?",
    focus:
      "B2B product range clarity, quality assurance, and fast wholesale ordering channels across Sri Lanka.",
  },
  {
    client: "Dilcia Homemade Sweet Bakes",
    industry: "Custom Cakes & Artisanal Bakes",
    question:
      "How do you turn social media browsers into confirmed celebration cake orders without endless back and forth on prices?",
    focus:
      "Visual showcase storytelling and simple flavour and sizing guides that make ordering effortless.",
  },
  {
    client: "Aparakka Products",
    industry: "Ceylon Spices & Household Staples",
    question:
      "How do you help a household choose the right spice packs and place their first repeat order directly through WhatsApp?",
    focus:
      "Everyday cooking trust signals and friction free WhatsApp ordering bundles for busy families.",
  },
  {
    client: "Nenasala Peradeniya",
    industry: "Education & Skill Training",
    question:
      "What helps students and parents choose the right course intake with confidence when comparing local training institutes?",
    focus:
      "Clear course outcomes, intake timelines, and straightforward admissions guidance.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 01 · HERO */}
      <section className="bg-[#FFFFFF] pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <h1 className="font-editorial text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
                Running ads is easy. What makes customers choose you?
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#6E6E73]">
                Hi, I’m Tishan Samaranayake. I help business owners understand
                their customers and turn those insights into effective marketing
                strategies across Google, Meta and LinkedIn.
              </p>

              <p className="mt-4 text-sm font-medium text-[#1D1D1F]">
                Tishan Samaranayake &nbsp;|&nbsp; Founder &amp; Marketing
                Strategist
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="/#lets-talk"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5]"
                >
                  Let’s Talk About Your Business
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/#customer-check"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-4 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
                >
                  Take the 60 Second Customer Check
                </a>
              </div>
            </div>

            {/* Right Visual: Founder Portrait */}
            <div className="lg:col-span-5">
              <FounderPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* 02 · THE CUSTOMER'S POINT OF VIEW */}
      <section className="border-y border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Story Copy */}
            <div className="lg:col-span-6">
              <div className="space-y-1 text-lg font-medium text-[#6E6E73] sm:text-xl">
                <p>They saw your ad.</p>
                <p>They visited your website.</p>
                <p>They even messaged to ask for the price.</p>
              </div>

              <h2 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-[#1D1D1F] sm:text-4xl">
                So, why didn’t they buy?
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
                <p>
                  Imagine you’re the customer. You message two businesses on
                  WhatsApp asking for a quote. One drops a bare price with no
                  context. The other explains what’s included, shares similar
                  work and tells you when they can start.
                </p>
                <p className="font-semibold text-[#1D1D1F]">
                  Which one would you feel comfortable paying?
                </p>
                <p>
                  That’s where my work begins. I look at what your customer saw,
                  what they asked and where trust breaks down between the first
                  enquiry and the sale.
                </p>
              </div>
            </div>

            {/* Coded WhatsApp / Enquiry Chat Comparison (Currency Free) */}
            <div className="lg:col-span-6">
              <div
                aria-label="Comparison of two business replies to a customer price enquiry"
                className="mx-auto max-w-md rounded-[2rem] border border-[#D2D2D7] bg-[#FFFFFF] p-5 shadow-md sm:p-6"
              >
                {/* Top Chat Header */}
                <div className="flex items-center justify-between border-b border-[#D2D2D7]/70 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-xs font-bold text-[#1D1D1F]">
                      C
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#1D1D1F]">
                        Prospective Customer
                      </div>
                      <div className="text-[11px] text-[#6E6E73]">
                        WhatsApp / Website Enquiry
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]">
                    2 Replies
                  </span>
                </div>

                {/* Incoming Customer Bubble */}
                <div className="mt-4">
                  <div className="inline-block max-w-[85%] rounded-2xl rounded-tl-sm border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-2.5 text-sm text-[#1D1D1F]">
                    Hi, I saw your ad. How much do you charge for this?
                  </div>
                  <div className="mt-1 text-[11px] text-[#86868B]">
                    Customer · 2:10 PM
                  </div>
                </div>

                {/* Contrasting Replies */}
                <div className="mt-4 space-y-3">
                  {/* Typical Reply */}
                  <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7]/70 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                        Typical Reply · Ghosted
                      </span>
                      <span className="text-[11px] text-[#86868B]">
                        Seen 2:14 PM
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#1D1D1F]/80">
                      &ldquo;Our standard package starts from [Price]. Let us
                      know if interested.&rdquo;
                    </p>
                  </div>

                  {/* Trust Building Reply */}
                  <div className="rounded-2xl border border-[#0071E3] bg-[#FFFFFF] p-4 shadow-xs ring-1 ring-[#0071E3]/15">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
                        Strategy Led Reply · Converts
                      </span>
                      <span className="rounded-full bg-[#0071E3]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3]">
                        Builds Trust
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#1D1D1F]">
                      &ldquo;Happy to share exact pricing. Here is what’s
                      included, two recent examples like yours, and our next
                      available start date. Which option fits best?&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · 60 SECOND CUSTOMER CHECK */}
      <section
        id="customer-check"
        className="scroll-mt-20 bg-[#FFFFFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              What’s happening in your business?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              Choose the situation that sounds most familiar. I’ll show you what
              I’d check first.
            </p>
          </div>

          <CustomerCheck />
        </div>
      </section>

      {/* 04 · HOW I WORK */}
      <section
        id="how-we-work"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                Good marketing starts with understanding people.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
                Every business is different. So is the way its customers make
                decisions.
              </p>
            </div>
            <a
              href="/solutions/customer-journey-strategy/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              Explore How I Work
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_I_WORK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6"
              >
                <div className="font-editorial text-sm font-semibold text-[#0071E3]">
                  {item.step}
                </div>
                <h3 className="font-editorial mt-2 text-xl font-semibold text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Independent Closed Disclosure Control */}
          <details className="group mt-8 max-w-3xl rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#1D1D1F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] [&::-webkit-details-marker]:hidden">
              <span>Behind the Strategy</span>
              <ChevronDown className="h-4 w-4 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="mt-3 border-t border-[#D2D2D7]/70 pt-3 text-sm leading-relaxed text-[#6E6E73]">
              I use Google Analytics 4 and Google Tag Manager to track actions
              such as completed forms. Then I compare enquiries with sales
              records to see which marketing brought in paying customers.
            </p>
          </details>
        </div>
      </section>

      {/* 05 · SOLUTIONS */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              How I can help your business grow.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SOLUTIONS_CARDS.map((card) => (
              <a
                key={card.title}
                href={card.href}
                className="group flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-7 transition-all hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-editorial text-2xl font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                      {card.title}
                    </h3>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-[#1D1D1F]/85">
                    {card.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#D2D2D7]/80 pt-4 text-xs font-medium text-[#86868B]">
                  {card.technicalLine}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · CLIENT STORIES AND FOUNDER */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                Real businesses. Real customer challenges.
              </h2>
            </div>
            <a
              href="/stories/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              Explore Client Stories
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_STORY_PROMPTS.map((item) => (
              <div
                key={item.client}
                className="flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                    {item.client}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#6E6E73]">
                    {item.industry}
                  </div>
                  <p className="font-editorial mt-4 text-lg font-medium leading-snug text-[#1D1D1F]">
                    {item.question}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#D2D2D7]/70 pt-4 text-sm leading-relaxed text-[#6E6E73]">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>

          {/* Direct Founder Commitment Block */}
          <div className="mt-12 flex flex-col justify-between gap-6 rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <h3 className="font-editorial text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                You’ll work directly with me.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
                I’ll take the time to understand your business, guide your
                marketing strategy and explain what the results mean for your
                next decision.
              </p>
            </div>
            <a
              href="/about/"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
            >
              Get to Know Me
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 07 · CONTACT */}
      <InquirySection />
    </>
  );
}
