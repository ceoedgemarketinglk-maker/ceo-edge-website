"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

interface CheckOption {
  id: string;
  question: string;
  response: string;
  behindTheStrategy: string;
}

const CHECK_OPTIONS: CheckOption[] = [
  {
    id: "attract",
    question: "I’m struggling to attract new customers.",
    response:
      "Think about a customer you’d love to have more of. How did they find you? I’d start there and check whether someone with the same need can easily find what you offer.",
    behindTheStrategy:
      "Customer research, search demand and audience targeting.",
  },
  {
    id: "enquiries",
    question: "I’m getting enquiries but very few sales.",
    response:
      "I’d start with a few recent enquiries. Were those people a good fit? Did your reply explain what they’d get, what it would cost and how to take the next step?",
    behindTheStrategy:
      "Enquiry quality, landing pages, conversion tracking and follow-up.",
  },
  {
    id: "competitors",
    question: "My competitors are getting found before me.",
    response:
      "I’d look at what people search for in the areas you serve, then compare the results they see. Can they tell at a glance that you offer exactly what they need?",
    behindTheStrategy:
      "Search terms, local SEO, Google Ads and service pages.",
  },
  {
    id: "measurement",
    question: "I’m spending money on marketing but don’t know what’s working.",
    response:
      "I’d match recent enquiries to the work you actually won. If a report counts a button click as a new customer, we’ll fix what it measures before deciding where to spend more.",
    behindTheStrategy:
      "Google Analytics 4, Google Tag Manager and sales records.",
  },
];

export default function CustomerCheck() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedOption =
    CHECK_OPTIONS.find((item) => item.id === selectedId) ?? null;

  function handleDiscussClick() {
    if (!selectedOption) return;

    window.dispatchEvent(
      new CustomEvent("ceoedge:select-challenge", {
        detail: selectedOption.question,
      })
    );

    const contactSection = document.getElementById("lets-talk");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="mt-8">
      {/* Four Unselected Choices Initially */}
      <div
        role="radiogroup"
        aria-label="What is happening in your business?"
        className="grid gap-3.5 sm:grid-cols-2"
      >
        {CHECK_OPTIONS.map((option) => {
          const isSelected = option.id === selectedId;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedId(option.id)}
              className={`flex items-start gap-3.5 rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 ${
                isSelected
                  ? "border-[#0071E3] bg-[#F5F5F7] shadow-xs ring-1 ring-[#0071E3]/25"
                  : "border-[#D2D2D7] bg-[#FFFFFF] hover:border-[#0071E3]/50 hover:bg-[#F5F5F7]/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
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
                {option.question}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Region for Selected Result Only */}
      <div aria-live="polite" className="mt-6">
        {selectedOption && (
          <div className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 sm:p-8">
            <p className="max-w-3xl text-base leading-relaxed text-[#1D1D1F] sm:text-lg">
              {selectedOption.response}
            </p>

            {/* Closed Disclosure Control by Default */}
            <details
              key={selectedOption.id}
              className="group mt-5 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] px-4 py-3"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#1D1D1F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] [&::-webkit-details-marker]:hidden">
                <span>Behind the Strategy</span>
                <ChevronDown className="h-4 w-4 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-2.5 border-t border-[#D2D2D7]/70 pt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                {selectedOption.behindTheStrategy}
              </p>
            </details>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleDiscussClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
              >
                Discuss This With Tishan
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-xs text-[#6E6E73]">
                You can change your answer or tell me more when you get in
                touch.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
