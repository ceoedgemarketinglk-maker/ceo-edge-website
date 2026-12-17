import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import CustomerCheck from "@/components/CustomerCheck";
import InquirySection from "@/components/InquirySection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "CEO Edge Marketing | Marketing Strategy & Paid Ads",
  description:
    "Marketing strategy and campaign management across Google, Facebook, Instagram and LinkedIn. Work directly with Tishan Samaranayake at CEO Edge Marketing.",
  path: "/",
});

const SERVICES_LIST = [
  {
    title: "Marketing Strategy",
    description:
      "Clarify your customer focus, offer and enquiry journey through a focused strategy session and written 90-Day Priority Plan.",
    href: "/solutions/customer-journey-strategy/",
  },
  {
    title: "Google Ads Management",
    description:
      "Campaign research, setup, ad copy, conversion tracking and ongoing optimisation to reach people searching for what you offer.",
    href: "/solutions/google-growth/",
  },
  {
    title: "Facebook & Instagram Advertising",
    description:
      "Monthly campaign management with ad copy, design and video support scoped to what your business needs.",
    href: "/solutions/meta-growth/",
  },
  {
    title: "LinkedIn Ads Management",
    description:
      "Monthly B2B campaign management, including audience planning, creative support and performance review.",
    href: "/solutions/linkedin-b2b/",
  },
];

const HOW_WE_WORK_STEPS = [
  {
    step: "01",
    title: "Review your situation.",
    description:
      "Understand your offer, existing marketing and where customer enquiries are slowing down.",
  },
  {
    step: "02",
    title: "Agree the work and costs.",
    description:
      "Confirm whether a strategy session or monthly campaign management fits best, along with responsibilities and budget.",
  },
  {
    step: "03",
    title: "Deliver and review.",
    description:
      "Complete the agreed work and use enquiry quality and sales feedback to guide your next priorities.",
  },
];

const CLIENT_PROJECTS = [
  {
    client: "KeepUp Elevators",
    slug: "keepup-elevators",
    serviceTag: "Meta Ads & Lead Generation",
    whatIDid:
      "Reviewed buyer questions around safety, shaft space and maintenance, then aligned Meta ads and landing-page prompts with the quotation process.",
  },
  {
    client: "CEO Global",
    slug: "ceo-global",
    serviceTag: "Meta Ads & Brand Building",
    whatIDid:
      "Structured service messaging around tax compliance, bookkeeping and statutory filings to build confidence with business owners.",
  },
  {
    client: "Matha Land Solutions",
    slug: "matha-land-solutions",
    serviceTag: "Meta Ads & Qualified Leads",
    whatIDid:
      "Highlighted location, clear deeds and neighbourhood details so buyers had the essentials before booking a site visit.",
  },
  {
    client: "Senodha Foods",
    slug: "senodha-foods",
    serviceTag: "Meta Ads & Qualified Leads",
    whatIDid:
      "Organised wholesale quotation details across quantities, serving economics and delivery terms for commercial buyers.",
  },
  {
    client: "Dilcia Homemade Sweet Bakes",
    slug: "dilcia-homemade-sweet-bakes",
    serviceTag: "Meta Ads & Brand Building",
    whatIDid:
      "Streamlined how social media browsers confirm celebration cake orders and pricing without endless back-and-forth messages.",
  },
  {
    client: "Aparakka Products",
    slug: "aparakka-products",
    serviceTag: "Meta Ads & Brand Building",
    whatIDid:
      "Simplified spice-pack selection so households could easily choose what they need and place repeat orders on WhatsApp.",
  },
  {
    client: "Nenasala Peradeniya",
    slug: "nenasala-peradeniya",
    serviceTag: "Meta Ads & Qualified Leads",
    whatIDid:
      "Clarified course options and intake details so students and parents could compare programmes and enrol with confidence.",
  },
  {
    client: "SupplementShop",
    slug: "supplementshop",
    serviceTag: "Google Ads & Sales",
    whatIDid:
      "Structured Google Search campaigns, conversion tracking and product pages around relevant buyer searches to drive direct sales.",
  },
];

function findAsset(folder: string, slug: string): string | null {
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

export default function HomePage() {
  const projects = CLIENT_PROJECTS.map((item) => ({
    ...item,
    logoSrc: findAsset("logos", item.slug),
  }));

  return (
    <>
      {/* 01 · PERSONAL HERO */}
      <section className="bg-[#FFFFFF] py-12 sm:py-[72px]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-editorial text-[34px] font-bold leading-[1.16] tracking-tight text-[#1D1D1F] sm:text-[52px] sm:leading-[1.14]">
                Marketing strategy and ads built around your customers.
              </h1>

              <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#6E6E73] sm:text-[18px]">
                I’m Tishan Samaranayake. I help business owners decide who to
                target, what to say and where to invest, and manage campaigns
                across Google, Facebook, Instagram and LinkedIn.
              </p>

              <p className="mt-3.5 text-base leading-[1.6] text-[#1D1D1F]">
                Start with a focused strategy review or discuss ongoing campaign
                management.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="/#lets-talk"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#005BB5]"
                >
                  Book a Free 15-Minute Chat
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/#selected-work"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 px-3 py-2 text-base font-semibold text-[#0071E3] transition-colors hover:text-[#005BB5]"
                >
                  Explore Client Work
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <FounderPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* 02 · SELECTED CLIENT WORK (ALL 8 UNIFORM BOXES) */}
      <section
        id="selected-work"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#F5F5F7] py-12 sm:py-[72px]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Selected Client Work
              </span>
              <h2 className="font-editorial mt-2 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
                Real projects. Practical decisions.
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

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  {project.logoSrc ? (
                    <img
                      src={project.logoSrc}
                      alt={`${project.client} logo`}
                      className="h-9 w-auto max-w-[110px] object-contain"
                    />
                  ) : (
                    <span className="font-editorial text-base font-bold text-[#1D1D1F]">
                      {project.client}
                    </span>
                  )}
                  <span className="text-right text-[11px] font-semibold uppercase leading-snug tracking-wider text-[#0071E3]">
                    {project.serviceTag}
                  </span>
                </div>

                <div className="mt-6 border-t border-[#D2D2D7] pt-4">
                  <h3 className="font-editorial text-[17px] font-semibold text-[#1D1D1F]">
                    {project.client}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#6E6E73]">
                    {project.whatIDid}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · SERVICES (INTRO ON LEFT, 4 STACKED ROWS ON RIGHT) */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] py-12 sm:py-[72px]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                What I Can Help With
              </span>
              <h2 className="font-editorial mt-2 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
                Four ways we can work on your growth.
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-[#6E6E73]">
                Clear monthly campaign management or a focused strategy session,
                with no bloated retainers.
              </p>
            </div>

            <div className="divide-y divide-[#D2D2D7] border-y border-[#D2D2D7] lg:col-span-8">
              {SERVICES_LIST.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex items-start justify-between gap-6 py-6 transition-colors"
                >
                  <div>
                    <h3 className="font-editorial text-[20px] font-semibold text-[#1D1D1F] transition-colors group-hover:text-[#0071E3]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-[1.6] text-[#6E6E73]">
                      {service.description}
                    </p>
                  </div>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · CUSTOMER CHECK */}
      <section
        id="customer-check"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#F5F5F7] py-8 sm:py-10"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Quick Diagnostic
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
              Where is your marketing losing momentum?
            </h2>
            <p className="mt-2.5 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
              Choose the situation that sounds most familiar. I’ll show you what
              I’d check first.
            </p>
          </div>

          <CustomerCheck />
        </div>
      </section>

      {/* 05 · HOW WE WORK TOGETHER (3 COMPACT NUMBERED ROWS) */}
      <section
        id="how-we-work"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#FFFFFF] py-8 sm:py-10"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Process
              </span>
              <h2 className="font-editorial mt-2 text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
                How we work together
              </h2>
            </div>

            <div className="divide-y divide-[#D2D2D7] border-y border-[#D2D2D7] lg:col-span-8">
              {HOW_WE_WORK_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="font-editorial text-sm font-bold text-[#0071E3]">
                    {item.step}
                  </span>
                  <div className="sm:w-56 sm:shrink-0">
                    <h3 className="font-editorial text-[19px] font-semibold text-[#1D1D1F]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-base leading-[1.6] text-[#6E6E73]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · DIRECT ACCESS + ENGAGEMENT ROUTES + CONTACT */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] pt-8 sm:pt-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 border-b border-[#D2D2D7] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-editorial text-[28px] font-bold leading-[1.25] text-[#1D1D1F] sm:text-[36px]">
                You’ll work directly with me.
              </h2>
              <p className="mt-2.5 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
                I review your business, lead the strategy and explain what the
                results mean for your next decision. Start with a free 15-minute
                intro chat.
              </p>
            </div>

            <div className="space-y-3.5 lg:col-span-6">
              <div className="border-l-2 border-[#0071E3] pl-4">
                <h3 className="font-editorial text-base font-semibold text-[#1D1D1F]">
                  Strategy
                </h3>
                <p className="mt-1 text-base leading-[1.6] text-[#6E6E73]">
                  A paid working session with a written 90-Day Priority Plan.
                </p>
              </div>
              <div className="border-l-2 border-[#0071E3] pl-4">
                <h3 className="font-editorial text-base font-semibold text-[#1D1D1F]">
                  Campaign management
                </h3>
                <p className="mt-1 text-base leading-[1.6] text-[#6E6E73]">
                  An agreed monthly scope across Google, Meta or LinkedIn, with
                  creative support where needed.
                </p>
              </div>
            </div>
          </div>
        </div>

        <InquirySection />
      </section>
    </>
  );
}
