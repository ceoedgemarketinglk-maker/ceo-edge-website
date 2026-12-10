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
            className="rounded-2xl border border-[#E6DFD3] bg-white transition-shadow hover:shadow-xs"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-base font-semibold text-[#162032]">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#C86D2D] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#E6DFD3]/70 px-5 pb-4 pt-3 text-sm leading-relaxed text-[#4A5568]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
