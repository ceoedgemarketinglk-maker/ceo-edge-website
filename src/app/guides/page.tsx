import type { Metadata } from "next";
import {
  ArrowRight,
  Clock,
  Compass,
  FileText,
  Layers,
  MessageCircle,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { GUIDES } from "@/data/guides";
import GuidesWorksheets from "@/components/GuidesWorksheets";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Marketing Guides & Planning Tools | CEO Edge Marketing",
  description:
    "Practical marketing guides, frameworks and planning worksheets for business owners. Choose the right customers, plan purposeful content and improve conversions.",
  path: "/guides/",
});

const WHATSAPP_HUB_URL = `https://wa.me/94771509042?text=${encodeURIComponent(
  "Hi Tishan, I was exploring your Guides & Tools page. My business is [business name], and the issue I would like to discuss is [challenge]."
)}`;

const CHALLENGE_CARDS = [
  {
    symptom: "We need more suitable customers.",
    label: "Understand your customers",
    detail: "Customer selection, buying triggers and positioning.",
    href: "/guides/which-customers-should-your-marketing-focus-on/",
    icon: Users,
  },
  {
    symptom: "We never know what to post.",
    label: "Plan your content",
    detail: "Buyer questions, useful formats and practical planning.",
    href: "/guides/how-to-plan-content-around-customer-questions/",
    icon: Layers,
  },
  {
    symptom: "We are unsure where to spend.",
    label: "Choose your channels",
    detail: "Google, Meta, LinkedIn and smart budget tests.",
    href: "/guides/google-vs-meta-vs-linkedin/",
    icon: Compass,
  },
  {
    symptom: "We get enquiries but few sales.",
    label: "Improve your customer journey",
    detail: "Pricing clarity, proof, response speed and follow up.",
    href: "/guides/why-website-and-whatsapp-inquiries-stop-replying/",
    icon: TrendingUp,
  },
];

const GROWTH_STAGES = [
  {
    step: "01",
    title: "Right Customer",
    note: "Focus on buyers with clear urgency and healthy margins.",
  },
  {
    step: "02",
    title: "Useful Content",
    note: "Answer real questions about fit, price and process.",
  },
  {
    step: "03",
    title: "Right Channel",
    note: "Match Google, Meta or LinkedIn to how people buy.",
  },
  {
    step: "04",
    title: "Enquiry to Sale",
    note: "Remove friction between the first quote and payment.",
  },
];

const PRACTICE_DECISIONS = [
  {
    client: "KeepUp Elevators",
    category: "Meta Ads & Lead Qualification",
    decision: "Asking scoping questions before the first price call",
    summary:
      "Instead of collecting bare phone numbers that led to vague price debates, structured lead forms gathered building stage and floor count upfront so the sales team could educate families and quote accurately.",
    href: "/stories/#keepup-elevators",
  },
  {
    client: "Senodha Foods",
    category: "B2B Wholesale Positioning",
    decision: "Building one forwardable quote for purchasing teams",
    summary:
      "Because hotel staff who test product samples rarely sign the purchase order, putting per serving economics, MOQs and delivery terms into a single clean quote helped buyers get faster internal approval.",
    href: "/stories/#senodha-foods",
  },
];

export default function GuidesHubPage() {
  const foundationalGuides = GUIDES.filter((g) => g.stage === "foundational");
  const practicalGuides = GUIDES.filter((g) => g.stage === "practical");

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Marketing Guides and Planning Tools for Business Owners",
    description:
      "Practical marketing guides, examples and worksheets by Tishan Samaranayake at CEO Edge Marketing.",
    url: "https://ceoedgemarketing.com/guides/",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: GUIDES.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://ceoedgemarketing.com/guides/${guide.slug}/`,
        name: guide.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* 01 · COMPACT HERO + 4-STAGE VISUAL */}
      <section className="bg-[#FFFFFF] pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Guides &amp; Planning Tools
              </span>

              <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-[#1D1D1F] sm:text-5xl">
                Understand your customers. Make better marketing decisions.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
                Practical guides, commercial comparisons and free planning
                worksheets to help you attract suitable customers, create more
                useful content and turn enquiries into paid work.
              </p>

              <p className="mt-4 text-sm font-medium text-[#1D1D1F]">
                Written by{" "}
                <a
                  href="/about/"
                  className="text-[#0071E3] underline-offset-4 hover:underline"
                >
                  Tishan Samaranayake
                </a>
                , founder of CEO Edge Marketing.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#foundational-guides"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5]"
                >
                  Explore the guides
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#planning-tools"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
                >
                  <FileText className="h-4 w-4" />
                  Open free worksheets
                </a>
              </div>
            </div>

            {/* Right Visual: Coded 4-Stage Growth Decision Map */}
            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-[#D2D2D7] bg-[#F5F5F7] p-6">
                <div className="flex items-center justify-between border-b border-[#D2D2D7] pb-3.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                    How Strategy Connects
                  </span>
                  <Target className="h-4 w-4 text-[#0071E3]" />
                </div>

                <div className="mt-4 space-y-3">
                  {GROWTH_STAGES.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-3.5"
                    >
                      <span className="font-editorial flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/10 text-xs font-bold text-[#0071E3]">
                        {item.step}
                      </span>
                      <div>
                        <div className="font-editorial text-sm font-semibold text-[#1D1D1F]">
                          {item.title}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#6E6E73]">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · CHOOSE YOUR CHALLENGE */}
      <section className="border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
              What would you like to improve?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#6E6E73]">
              Start with the situation that feels closest to your business right
              now.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHALLENGE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.label}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 transition-all hover:border-[#0071E3] hover:shadow-sm"
                >
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F7] text-[#0071E3] transition-colors group-hover:bg-[#0071E3] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-xs font-semibold text-[#0071E3]">
                      &ldquo;{card.symptom}&rdquo;
                    </p>
                    <h3 className="font-editorial mt-2 text-lg font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                      {card.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                      {card.detail}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                    Open guide
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 · FOUNDATIONAL GUIDES + INTERACTIVE WORKSHEETS */}
      <section
        id="foundational-guides"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#FFFFFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Start Here · Strategy Foundations
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Customer focus and content planning come before ad spend.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
              Before adjusting bids or boosting posts, get clear on which buyers
              matter most and what information they need to trust you.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {foundationalGuides.map((guide) => (
              <article
                key={guide.slug}
                className="group flex flex-col justify-between rounded-[2rem] border border-[#D2D2D7] bg-[#F5F5F7] p-7 transition-all hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:shadow-sm sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-semibold text-[#0071E3]">
                      {guide.stageLabel} · {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6E6E73]">
                      <Clock className="h-3.5 w-3.5" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-5 text-2xl font-semibold leading-snug text-[#1D1D1F] sm:text-3xl">
                    <a
                      href={`/guides/${guide.slug}/`}
                      className="transition-colors group-hover:text-[#0071E3]"
                    >
                      {guide.title}
                    </a>
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
                    {guide.cardDescription}
                  </p>

                  {/* Mini Visual Preview Strip inside each Foundational Card */}
                  {guide.tableBlock && (
                    <div className="mt-5 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#0071E3]">
                        Preview: {guide.tableBlock.eyebrow}
                      </div>
                      <div className="mt-2.5 space-y-2">
                        {guide.tableBlock.rows.slice(0, 2).map((row) => (
                          <div
                            key={row.col1}
                            className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs"
                          >
                            <div className="font-semibold text-[#1D1D1F]">
                              {row.col1}
                            </div>
                            <div className="mt-0.5 text-[#6E6E73]">
                              {row.col2}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D2D2D7] pt-5">
                  <span className="text-xs font-medium text-[#6E6E73]">
                    {guide.includesLabel}
                  </span>
                  <a
                    href={`/guides/${guide.slug}/`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
                  >
                    {guide.cardCta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Browser-Printable Worksheets */}
          <GuidesWorksheets />
        </div>
      </section>

      {/* 04 · PRACTICAL GUIDES LIBRARY */}
      <section
        id="practical-guides"
        className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#F5F5F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1D1D1F]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Ads, Channels &amp; Conversion
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              More guidance for your next marketing decision.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
              Focused breakdowns covering Facebook boosting, platform selection
              and stalled WhatsApp or website enquiries.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {practicalGuides.map((guide) => (
              <article
                key={guide.slug}
                className="group flex flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7 transition-all hover:border-[#0071E3] hover:shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1D1D1F]">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6E6E73]">
                      <Clock className="h-3.5 w-3.5" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-5 text-xl font-semibold leading-snug text-[#1D1D1F] sm:text-2xl">
                    <a
                      href={`/guides/${guide.slug}/`}
                      className="transition-colors group-hover:text-[#0071E3]"
                    >
                      {guide.title}
                    </a>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                    {guide.cardDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#D2D2D7]/80 pt-5">
                  <div className="text-[11px] font-medium text-[#86868B]">
                    {guide.includesLabel}
                  </div>
                  <a
                    href={`/guides/${guide.slug}/`}
                    className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0071E3] transition-colors hover:text-[#005BB5]"
                  >
                    {guide.cardCta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · THINKING IN PRACTICE + CLOSING INVITATION */}
      <section className="border-t border-[#D2D2D7] bg-[#FFFFFF] pb-24 pt-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Applied Experience
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
                See how the thinking works in practice.
              </h2>
            </div>
            <a
              href="/stories/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
            >
              View all 5 client stories
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {PRACTICE_DECISIONS.map((item) => (
              <a
                key={item.client}
                href={item.href}
                className="group rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-7 transition-all hover:border-[#0071E3] hover:bg-[#FFFFFF]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                    {item.client} · {item.category}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform group-hover:translate-x-1 group-hover:text-[#0071E3]" />
                </div>
                <h3 className="font-editorial mt-3 text-xl font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                  {item.decision}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                  {item.summary}
                </p>
              </a>
            ))}
          </div>

          {/* Closing Invitation Card */}
          <div className="mt-14 rounded-[2rem] border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-12 text-center sm:px-12">
            <h2 className="font-editorial text-3xl font-semibold text-[#1D1D1F] sm:text-4xl">
              Need help applying this to your business?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              Tell me what you sell, who you want to reach and where enquiries
              currently stall. We will diagnose the gap together and map out
              your practical next move.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="/#lets-talk"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-8 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5] sm:w-auto"
              >
                Talk to Tishan
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={WHATSAPP_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Prefer WhatsApp? Send your question
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
