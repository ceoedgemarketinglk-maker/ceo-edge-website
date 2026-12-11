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
    <header className="sticky top-0 z-40 border-b border-[#D2D2D7]/80 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D1D1F] text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors group-hover:bg-[#0071E3]"
          >
            CE
          </span>
          <div className="flex flex-col">
            <span className="font-editorial text-lg font-semibold tracking-tight text-[#1D1D1F] leading-tight">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-medium text-[#6E6E73] leading-tight">
              Led by {SITE_CONFIG.founderName}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          <Link
            href="/#how-we-work"
            className="text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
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
              className="flex items-center gap-1 py-1.5 text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
            >
              Solutions
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  solutionsOpen ? "rotate-180 text-[#0071E3]" : ""
                }`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-2 shadow-xl">
                  {SOLUTIONS_LIST.map((solution) => (
                    <a
                      key={solution.slug}
                      href={`/solutions/${solution.slug}/`}
                      onClick={() => setSolutionsOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F7]"
                    >
                      <div className="text-sm font-semibold text-[#1D1D1F]">
                        {solution.navLabel}
                      </div>
                      <div className="mt-0.5 text-xs text-[#6E6E73]">
                        {solution.shortTagline}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/stories/"
            className="text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
          >
            Client Stories
          </a>

          <a
            href="/about/"
            className="text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
          >
            About Tishan
          </a>

          <a
            href="/guides/"
            className="text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
          >
            Simple Guides
          </a>

          <Link
            href="/#lets-talk"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#005BB5]"
          >
            Let&apos;s Talk
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href="/#lets-talk"
            className="shrink-0 whitespace-nowrap rounded-full bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005BB5]"
          >
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] text-[#1D1D1F]"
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
        <div className="border-t border-[#D2D2D7] bg-[#F5F5F7] px-4 pb-6 pt-3 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            <Link
              href="/#how-we-work"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              How We Work
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSolutionsOpen && (
                <div className="mt-1 ml-3 flex flex-col space-y-1 border-l-2 border-[#D2D2D7] pl-3">
                  {SOLUTIONS_LIST.map((solution) => (
                    <a
                      key={solution.slug}
                      href={`/solutions/${solution.slug}/`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2.5 py-2 text-sm font-medium text-[#1D1D1F]/85 hover:bg-[#FFFFFF] hover:text-[#0071E3]"
                    >
                      {solution.navLabel}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/stories/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              Client Stories
            </a>

            <a
              href="/about/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              About Tishan
            </a>

            <a
              href="/guides/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              Simple Guides
            </a>

            <div className="pt-3">
              <Link
                href="/#lets-talk"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 py-3 text-sm font-semibold text-white hover:bg-[#005BB5]"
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
