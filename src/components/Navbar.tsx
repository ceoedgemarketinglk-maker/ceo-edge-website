"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { SOLUTIONS_LIST } from "@/data/solutions";
import { SITE_CONFIG } from "@/config/site";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSolutionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E4D4B] text-sm font-bold text-[#FAF9F6] shadow-xs transition-colors group-hover:bg-[#C86D2D]"
          >
            CE
          </span>
          <div className="flex flex-col">
            <span className="font-editorial text-lg font-semibold tracking-tight text-[#162032] leading-tight">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-medium text-[#4A5568] leading-tight">
              Led by {SITE_CONFIG.founderName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          <Link
            href="/#how-we-work"
            className="text-sm font-medium text-[#162032]/85 transition-colors hover:text-[#C86D2D]"
          >
            How We Work
          </Link>

          {/* Solutions Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-haspopup="true"
              onClick={() => setSolutionsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setSolutionsOpen(false);
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSolutionsOpen((prev) => !prev);
                }
              }}
              className="flex items-center gap-1 py-1.5 text-sm font-medium text-[#162032]/85 transition-colors hover:text-[#C86D2D]"
            >
              Solutions
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  solutionsOpen ? "rotate-180 text-[#C86D2D]" : ""
                }`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-2 shadow-xl">
                  {SOLUTIONS_LIST.map((solution) => (
                    <Link
                      key={solution.slug}
                      href={`/solutions/${solution.slug}/`}
                      onClick={() => setSolutionsOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#FAF9F6]"
                    >
                      <div className="text-sm font-semibold text-[#162032]">
                        {solution.navLabel}
                      </div>
                      <div className="mt-0.5 text-xs text-[#4A5568]">
                        {solution.shortTagline}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/stories/"
            className="text-sm font-medium text-[#162032]/85 transition-colors hover:text-[#C86D2D]"
          >
            Client Stories
          </Link>

          <Link
            href="/about/"
            className="text-sm font-medium text-[#162032]/85 transition-colors hover:text-[#C86D2D]"
          >
            About Tishan
          </Link>

          <Link
            href="/guides/"
            className="text-sm font-medium text-[#162032]/85 transition-colors hover:text-[#C86D2D]"
          >
            Simple Guides
          </Link>

          <Link
            href="/#lets-talk"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C86D2D] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#AD5B22]"
          >
            Let&apos;s Talk
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href="/#lets-talk"
            className="shrink-0 whitespace-nowrap rounded-full bg-[#C86D2D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#AD5B22]"
          >
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DFD3] bg-white text-[#162032]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6DFD3] bg-[#FAF9F6] px-4 pb-6 pt-3 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            <Link
              href="/#how-we-work"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#162032] hover:bg-white"
            >
              How We Work
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[#162032] hover:bg-white"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSolutionsOpen && (
                <div className="mt-1 ml-3 flex flex-col space-y-1 border-l-2 border-[#E6DFD3] pl-3">
                  {SOLUTIONS_LIST.map((solution) => (
                    <Link
                      key={solution.slug}
                      href={`/solutions/${solution.slug}/`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2.5 py-2 text-sm font-medium text-[#162032]/85 hover:bg-white hover:text-[#C86D2D]"
                    >
                      {solution.navLabel}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/stories/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#162032] hover:bg-white"
            >
              Client Stories
            </Link>

            <Link
              href="/about/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#162032] hover:bg-white"
            >
              About Tishan
            </Link>

            <Link
              href="/guides/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#162032] hover:bg-white"
            >
              Simple Guides
            </Link>

            <div className="pt-3">
              <Link
                href="/#lets-talk"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-5 py-3 text-sm font-semibold text-white"
              >
                Start a Friendly Conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
