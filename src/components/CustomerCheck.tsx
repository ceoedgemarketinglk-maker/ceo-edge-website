"use client";

import { useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

interface CustomerScenario {
  id: string;
  label: string;
  headline: string;
  diagnosis: string;
  firstStep: string;
  behindStrategy: string;
  prefillChallenge: string;
  showReplyComparison?: boolean;
}

const SCENARIOS: CustomerScenario[] = [
  {
    id: "attract",
    label: "I'm struggling to attract new customers.",
    headline: "Start with the customers who already chose you.",
    diagnosis:
      "Think about a customer you already have that you wish you had more of. How did they find you, and what problem were they trying to solve at that moment? Most businesses try to reach everyone at once instead of focusing their message on the exact situation that makes a good customer look for help.",
    firstStep:
      "Clarify who your best customers are, what triggered their search, and whether your ads or posts speak directly to that problem.",
    behindStrategy:
      "We review your audience targeting, ad creative messaging, and search demand across Google and Meta so your budget reaches active buyers rather than passive scrollers.",
    prefillChallenge:
      "We are struggling to attract enough suitable new customers and want to focus our message and ads on active buyers.",
  },
  {
    id: "convert",
    label: "I'm getting enquiries but very few sales.",
    headline: "Check where the conversation stops.",
    diagnosis:
      "Review your last ten enquiries. Did the customer stop replying before receiving a quote, immediately after seeing the price, or while waiting for more information? That tells us whether to investigate enquiry quality, offer clarity or follow-up first.",
    firstStep:
      "Improve how your website and first reply answer practical questions around inclusions, timelines, and proof before asking for a commitment.",
    behindStrategy:
      "We audit your landing page clarity, lead form questions, and WhatsApp reply structure to remove friction between the initial enquiry and a confirmed sale.",
    prefillChallenge:
      "We are getting enquiries, but too many conversations stall before turning into confirmed sales.",
    showReplyComparison: true,
  },
  {
    id: "competitors",
    label: "My competitors are getting found before me.",
    headline: "Show up where buyers actively compare options.",
    diagnosis:
      "Search on Google for the exact product or service your customers buy, using the words a normal buyer would type. If competitors appear first with clearer offers, stronger reviews, or pages built around specific buyer questions, customers will naturally contact them before they ever see your business.",
    firstStep:
      "Strengthen your visibility on high-intent searches and make sure the page visitors land on immediately proves why your business is the safer choice.",
    behindStrategy:
      "We align Google Search Ads, local SEO, and dedicated service pages around high-intent buyer keywords so you capture demand at the exact moment customers are comparing options.",
    prefillChallenge:
      "Competitors are showing up before us when buyers search online, and we want to capture more high-intent demand.",
  },
  {
    id: "tracking",
    label: "I'm spending money on marketing but don't know what's working.",
    headline: "Connect your enquiries to actual paid sales.",
    diagnosis:
      "When a new customer pays an invoice or places an order, can you trace back which ad, search, or post brought them in? Boosting posts or looking at likes and reach tells you who saw an ad, not which activity actually produced paying customers.",
    firstStep:
      "Connect your enquiry channels to real sales outcomes so you can stop spending on what brings noise and double down on what brings revenue.",
    behindStrategy:
      "We set up clean conversion tracking with Google Analytics 4 and Google Tag Manager, then match tracked enquiries against actual sales records to measure true customer acquisition cost.",
    prefillChallenge:
      "We are spending on marketing, but we do not have clear visibility into which ads or channels are actually bringing paying customers.",
  },
];

function ReplyComparison() {
  return (
    <div
      aria-label="Illustrative comparison of two replies to a customer price enquiry"
      className="mt-5 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#D2D2D7]/70 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
          Illustrative comparison
        </span>
        <span className="text-xs text-[#6E6E73]">
          WhatsApp / Website Enquiry
        </span>
      </div>

      <div className="mt-3.5 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1D1D1F]">
        &ldquo;Hi, I saw your ad. How much do you charge for this?&rdquo;
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="border-l-2 border-[#D2D2D7] pl-3.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
            Price-only reply
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#1D1D1F]/85">
            &ldquo;Our standard package starts from [Price]. Let us know if
            interested.&rdquo;
          </p>
        </div>

        <div className="border-l-2 border-[#0071E3] pl-3.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            Reply with useful context
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#1D1D1F]">
            &ldquo;Happy to share exact pricing. Here is what’s included, two
            recent examples like yours, and our next available start date. Which
            option fits best?&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

function DiagnosticCard({
  scenario,
  onBookCall,
}: {
  scenario: CustomerScenario;
  onBookCall: (prefill: string) => void;
}) {
  return (
    <div className="rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
        What I’d Check First
      </div>

      <h3 className="font-editorial mt-2 text-xl font-semibold leading-snug text-[#1D1D1F] sm:text-2xl">
        {scenario.headline}
      </h3>

      <p className="mt-3.5 text-base leading-[1.6] text-[#6E6E73]">
        {scenario.diagnosis}
      </p>

      {scenario.showReplyComparison && <ReplyComparison />}

      <div className="mt-5 rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
        <div className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
          Practical Next Step
        </div>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-[#1D1D1F]/90">
          {scenario.firstStep}
        </p>
      </div>

      <details className="group mt-4 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] px-4 py-3">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#1D1D1F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] [&::-webkit-details-marker]:hidden">
          <span>Behind the Strategy</span>
          <ChevronDown className="h-4 w-4 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <p className="mt-2.5 border-t border-[#D2D2D7]/70 pt-2.5 text-sm leading-relaxed text-[#6E6E73]">
          {scenario.behindStrategy}
        </p>
      </details>

      <div className="mt-6">
        <button
          type="button"
          onClick={() => onBookCall(scenario.prefillChallenge)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#005BB5] sm:w-auto"
        >
          Book a Free Call
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function CustomerCheck() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const activeScenario =
    SCENARIOS.find((item) => item.id === selectedId) ?? SCENARIOS[0];

  function handleSelect(id: string) {
    setSelectedId(id);

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        itemRefs.current[id]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  }

  function handleBookCall(prefill: string) {
    window.dispatchEvent(
      new CustomEvent("ceoedge:select-challenge", { detail: prefill })
    );
    document
      .getElementById("lets-talk")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="mt-8">
      {/* MOBILE LAYOUT: Inline Accordion Reveal Directly Under Clicked Option */}
      <div className="space-y-3 lg:hidden">
        {SCENARIOS.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              className="scroll-mt-24"
            >
              <button
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-expanded={isSelected}
                className={`flex min-h-[44px] w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isSelected
                    ? "border-[#0071E3] bg-[#FFFFFF] ring-1 ring-[#0071E3]/20"
                    : "border-[#D2D2D7] bg-[#FFFFFF] hover:border-[#86868B]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-[#0071E3] bg-[#0071E3]"
                      : "border-[#86868B] bg-[#FFFFFF]"
                  }`}
                >
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
                  )}
                </span>
                <span className="text-base font-medium leading-snug text-[#1D1D1F]">
                  {item.label}
                </span>
              </button>

              {isSelected && (
                <div className="mt-3">
                  <DiagnosticCard
                    scenario={item}
                    onBookCall={handleBookCall}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP LAYOUT: Side-by-Side Options & Answer Panel */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="space-y-3 lg:col-span-5">
          {SCENARIOS.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[44px] w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isSelected
                    ? "border-[#0071E3] bg-[#FFFFFF] ring-1 ring-[#0071E3]/20"
                    : "border-[#D2D2D7] bg-[#FFFFFF] hover:border-[#86868B]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-[#0071E3] bg-[#0071E3]"
                      : "border-[#86868B] bg-[#FFFFFF]"
                  }`}
                >
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
                  )}
                </span>
                <span className="text-base font-medium leading-snug text-[#1D1D1F]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <DiagnosticCard
            scenario={activeScenario}
            onBookCall={handleBookCall}
          />
        </div>
      </div>
    </div>
  );
}
