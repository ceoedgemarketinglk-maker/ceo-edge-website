"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ClientStoryPrompt {
  client: string;
  question: string;
  logoSrc?: string | null;
}

interface ClientStoriesCarouselProps {
  items: ClientStoryPrompt[];
}

export default function ClientStoriesCarousel({
  items,
}: ClientStoriesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function handleScroll(direction: "prev" | "next") {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = container.clientWidth / 3;
    const distance = cardWidth > 260 ? cardWidth + 24 : container.clientWidth * 0.85;

    container.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  return (
    <div className="mt-8">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Scroll Controls */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleScroll("prev")}
          aria-label="Previous client stories"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D2D2D7] bg-[#FFFFFF] text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => handleScroll("next")}
          aria-label="Next client stories"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D2D2D7] bg-[#FFFFFF] text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Horizontal Scroll Track: 3 Widgets Visible on Desktop */}
      <div
        ref={scrollRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {items.map((item) => (
          <div
            key={item.client}
            className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-7 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <div>
              {/* Client Name + Logo Beside It */}
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                  {item.client}
                </div>
                {item.logoSrc && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.logoSrc}
                    alt={`${item.client} logo`}
                    className="h-8 w-auto max-w-[96px] shrink-0 object-contain"
                  />
                )}
              </div>

              {/* Question Only */}
              <p className="font-editorial mt-4 text-xl font-medium leading-snug text-[#1D1D1F]">
                {item.question}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
