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
  },
  {
    id: "convert",
    label: "I'm getting enquiries but very few sales.",
    headline: "Fix what happens right after they ask for the price.",
    diagnosis:
      "Look at the last ten enquiries you received on WhatsApp, phone, or email. When someone asks for the price, do you reply with a bare number or do you explain what is included, show relevant proof, and guide the next step? Enquiries usually stall when buyers feel uncertain about value or what happens next.",
    firstStep:
      "Improve how your website and first reply answer practical questions around inclusions, timelines, and proof before asking for a commitment.",
    behindStrategy:
      "We audit your landing page clarity, lead form questions, and WhatsApp reply structure to remove friction between the initial enquiry and a confirmed sale.",
  },
  {
    id: "competitors",
    label: "My competitors are getting found before me.",
    headline: "Show up where buyers actively compare options.",
    diagnosis:
      "Search on Google for the exact product or service your customers buy, using the words a normal buyer would type. If competitors appear first with clearer offers, stronger reviews, or pages built around specific buyer questions, customers will naturally contact them before they ever see your business.",
    firstStep:
      "Strengthen your visibility on high intent searches and make sure the page visitors land on immediately proves why your business is the safer choice.",
    behindStrategy:
      "We align Google Search Ads, local SEO, and dedicated service pages around high intent buyer keywords so you capture demand at the exact moment customers are comparing options.",
  },
  {
    id: "tracking",
    label: "I'm spending money on marketing but don't know what's working.",
    headline: "Connect your enquiries to actual paid sales.",
    diagnosis:
      "When a new customer pays an invoice or places an order, can you trace back which ad, search, or post brought them in? Clicking boost or looking at likes and reach tells you who saw an ad, not which activity actually produced paying customers.",
    firstStep:
      "Connect your enquiry channels to real sales outcomes so you can stop spending on what brings noise and double down on what brings revenue.",
    behindStrategy:
      "We set up clean conversion tracking with Google Analytics 4 and Google Tag Manager, then match tracked enquiries against actual sales records to measure true customer acquisition cost.",
  },
];

function DiagnosticCard({ scenario }: { scenario: CustomerScenario }) {
  return (
    <div className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 sm:p-8">
      <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
        What I’d Check First
      </div>

      <h3 className="font-editorial mt-2 text-xl font-semibold leading-snug text-[#1D1D1F] sm:text-2xl">
        {scenario.headline}
      </h3>

      <p className="mt-3.5 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
        {scenario.diagnosis}
      </p>

      <div className="mt-5 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4">
        <div className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
          Practical Next Step
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#1D1D1F]/90">
          {scenario.firstStep}
        </p>
      </div>

      <details className="group mt-4 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] px-4 py-3">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold text-[#1D1D1F] focus:outline-none [&::-webkit-details-marker]:hidden">
          <span>Behind the Strategy</span>
          <ChevronDown className="h-4 w-4 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <p className="mt-2.5 border-t border-[#D2D2D7]/70 pt-2.5 text-xs leading-relaxed text-[#6E6E73] sm:text-sm">
          {scenario.behindStrategy}
        </p>
      </details>

      <div className="mt-6">
        <a
          href="/#lets-talk"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5] sm:w-auto"
        >
          Let’s Look at Your Business
          <ArrowRight className="h-4 w-4" />
        </a>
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

    // Smoothly keep the selected card in view on mobile screens
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        itemRefs.current[id]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  }

  return (
    <div className="mt-10">
      {/* MOBILE LAYOUT: Inline Accordion Reveal Directly Under Clicked Option */}
      <div className="space-y-3.5 lg:hidden">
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
                className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#0071E3] bg-[#F5F5F7] shadow-xs ring-1 ring-[#0071E3]/20"
                    : "border-[#D2D2D7] bg-[#FFFFFF] hover:border-[#86868B]"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-[#0071E3] bg-[#0071E3]"
                      : "border-[#86868B] bg-[#FFFFFF]"
                  }`}
                >
                  {isSelected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]" />
                  )}
                </span>
                <span className="text-base font-medium leading-snug text-[#1D1D1F]">
                  {item.label}
                </span>
              </button>

              {isSelected && (
                <div className="mt-3">
                  <DiagnosticCard scenario={item} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP LAYOUT: Side-by-Side Options & Answer Panel */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="space-y-3.5 lg:col-span-5">
          {SCENARIOS.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-pressed={isSelected}
                className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#0071E3] bg-[#F5F5F7] shadow-xs ring-1 ring-[#0071E3]/20"
                    : "border-[#D2D2D7] bg-[#FFFFFF] hover:border-[#86868B]"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-[#0071E3] bg-[#0071E3]"
                      : "border-[#86868B] bg-[#FFFFFF]"
                  }`}
                >
                  {isSelected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]" />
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
          <DiagnosticCard scenario={activeScenario} />
        </div>
      </div>
    </div>
  );
}
