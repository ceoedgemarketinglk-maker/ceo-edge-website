"use client";

import { useEffect, useRef } from "react";

export interface ClientProjectCard {
  client: string;
  slug: string;
  serviceTag: string;
  whatIDid: string;
  logoSrc: string | null;
}

export default function ClientWorkGrid({
  projects,
}: {
  projects: ClientProjectCard[];
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      // Only auto-scroll on mobile/tablet where horizontal scroll is active
      if (window.innerWidth >= 1024 || isPausedRef.current) return;

      const firstCard = container.querySelector<HTMLElement>("[data-card]");
      if (!firstCard) return;

      const gap = 16; // matches gap-4 (16px)
      const step = firstCard.offsetWidth + gap;
      const isAtEnd =
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 10;

      if (isAtEnd) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={scrollRef}
      onTouchStart={() => {
        isPausedRef.current = true;
      }}
      onTouchEnd={() => {
        setTimeout(() => {
          isPausedRef.current = false;
        }, 4000);
      }}
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
      className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {projects.map((project) => (
        <div
          key={project.slug}
          data-card
          className="flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 sm:w-[46%] lg:w-auto lg:shrink"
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
  );
}
