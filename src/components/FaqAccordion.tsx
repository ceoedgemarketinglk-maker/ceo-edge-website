"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { SolutionFaq } from "@/data/solutions";

export default function FaqAccordion({ faqs }: { faqs: SolutionFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] transition-all hover:border-[#0071E3]/60"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[44px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none"
            >
              <span className="text-base font-semibold leading-[1.5] text-[#1D1D1F]">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0071E3] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#D2D2D7]/80 px-5 pb-5 pt-3.5 text-base leading-[1.625] text-[#6E6E73]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
