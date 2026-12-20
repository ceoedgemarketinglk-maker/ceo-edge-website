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

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSolutionsOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleLetsTalkClick(e: React.MouseEvent<HTMLAnchorElement>) {
    setMobileOpen(false);
    setSolutionsOpen(false);

    const target = document.getElementById("lets-talk");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#D2D2D7]/80 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo (Wide/Horizontal) */}
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.brandName} — Home`}
          className="flex min-w-0 shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
          onClick={() => setMobileOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ceo-edge-logo.png"
            alt={`${SITE_CONFIG.brandName} logo`}
            className="h-10 w-auto max-w-[165px] object-contain object-left mix-blend-multiply sm:h-11 sm:max-w-[220px] lg:h-12 lg:max-w-[250px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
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
              onClick={() => setSolutionsOpen((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setSolutionsOpen(false);
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSolutionsOpen((prev) => !prev);
                }
              }}
              className="flex items-center gap-1 whitespace-nowrap rounded-md py-1.5 text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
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
                    <Link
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
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/stories/"
            className="whitespace-nowrap text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
          >
            Client Stories
          </Link>

          <Link
            href="/guides/"
            className="whitespace-nowrap text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
          >
            Guides &amp; Tools
          </Link>

          <Link
            href="/about/"
            className="whitespace-nowrap text-sm font-medium text-[#1D1D1F]/85 transition-colors hover:text-[#0071E3]"
          >
            About Tishan
          </Link>

          <Link
            href="/#lets-talk"
            onClick={handleLetsTalkClick}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#005BB5]"
          >
            Book a Free Call
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
          <Link
            href="/#lets-talk"
            onClick={handleLetsTalkClick}
            className="inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005BB5]"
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
        <div className="max-h-[calc(100dvh-65px)] overflow-y-auto border-t border-[#D2D2D7] bg-[#F5F5F7] px-5 pb-6 pt-3 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileSolutionsOpen}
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
                <div className="ml-3 mt-1 flex flex-col space-y-1 border-l-2 border-[#D2D2D7] pl-3">
                  {SOLUTIONS_LIST.map((solution) => (
                    <Link
                      key={solution.slug}
                      href={`/solutions/${solution.slug}/`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2.5 py-2 text-sm font-medium text-[#1D1D1F]/85 hover:bg-[#FFFFFF] hover:text-[#0071E3]"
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
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              Client Stories
            </Link>

            <Link
              href="/guides/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              Guides &amp; Tools
            </Link>

            <Link
              href="/about/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1D1D1F] hover:bg-[#FFFFFF]"
            >
              About Tishan
            </Link>

            <div className="pt-3">
              <Link
                href="/#lets-talk"
                onClick={handleLetsTalkClick}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 py-3 text-base font-semibold text-white hover:bg-[#005BB5]"
              >
                Book a Free Call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
