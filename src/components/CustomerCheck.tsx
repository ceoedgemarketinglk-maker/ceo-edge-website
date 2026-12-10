"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  MessageSquareWarning,
  Search,
  Building2,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { buildWhatsAppLink } from "@/config/site";

interface ChallengeOption {
  id: string;
  label: string;
  shortPrompt: string;
  recommendationTitle: string;
  recommendationBody: string;
  nextStepLabel: string;
  solutionHref: string;
  solutionName: string;
  prefillText: string;
  whatsappTopic: string;
  icon: "compass" | "message" | "search" | "building";
}

const CHALLENGE_OPTIONS: ChallengeOption[] = [
  {
    id: "unknown",
    label: "People don't know we exist yet",
    shortPrompt: "We have a solid product or service, but not enough people see us.",
    recommendationTitle:
      "Start with story-first Meta (Facebook & Instagram) discovery + clear brand messaging",
    recommendationBody:
      "When buyers are not actively searching for you yet, your job is to introduce yourself in a warm, relatable way. Instead of paying to boost random flyers, we share real stories about who you help and make your message unmistakably clear from the first glance.",
    nextStepLabel: "Explore Meta Growth",
    solutionHref: "/solutions/meta-growth/",
    solutionName: "Meta Growth",
    prefillText:
      "People don't know we exist yet — we want to build real awareness and trust around our business.",
    whatsappTopic:
      "Hi Tishan, I took the 60-Second Check on your site. Right now, people don't know we exist yet, and I'd like to discuss how to build real visibility.",
    icon: "compass",
  },
  {
    id: "low-quality-leads",
    label: "We get likes and inbox messages, but very few real buyers",
    shortPrompt: "People comment 'Price?' or DM us, then disappear without buying.",
    recommendationTitle:
      "Fix the customer journey, message clarity, and WhatsApp/inquiry follow-up before spending more on ads",
    recommendationBody:
      "Sending more traffic into a leaky customer path only multiplies frustration. Before putting another rupee or dollar into ads, we sharpen what your posts and website say, give buyers honest context upfront, and tighten how inquiries are handled on WhatsApp.",
    nextStepLabel: "Explore Customer Journey Strategy",
    solutionHref: "/solutions/customer-journey-strategy/",
    solutionName: "Customer Journey Strategy",
    prefillText:
      "We get likes and inbox messages, but very few real buyers — we need to fix our messaging and inquiry follow-up.",
    whatsappTopic:
      "Hi Tishan, I took the 60-Second Check on your site. We get likes and inbox messages, but very few real buyers—I'd love to discuss fixing our customer journey.",
    icon: "message",
  },
  {
    id: "competitors-first",
    label: "People search for what we sell, but they find our competitors first",
    shortPrompt: "Buyers are looking on Google, and we aren't showing up.",
    recommendationTitle:
      "Capture ready-to-buy customers on Google Search + clear local & website SEO",
    recommendationBody:
      "You do not need to convince someone who is already searching for your service—you simply need to show up clearly when they look. We pair focused Google Search visibility with clean website and Google Business fundamentals so serious buyers find you first.",
    nextStepLabel: "Explore Google Growth",
    solutionHref: "/solutions/google-growth/",
    solutionName: "Google Growth",
    prefillText:
      "People search for what we sell, but they find our competitors first — we want to show up on Google.",
    whatsappTopic:
      "Hi Tishan, I took the 60-Second Check on your site. People search for what we sell but find competitors first—I'd like to talk about Google Growth.",
    icon: "search",
  },
  {
    id: "b2b-overseas",
    label:
      "We sell to other businesses or overseas clients and struggle to reach decision-makers",
    shortPrompt: "We need credible conversations with founders, directors, or international buyers.",
    recommendationTitle:
      "Focus on LinkedIn positioning, decision-maker outreach, and B2B trust-building",
    recommendationBody:
      "Corporate and overseas buyers check your founder's credibility long before they book a call. We position your LinkedIn profile and content like a trusted peer and start warm, respectful conversations directly with the decision-makers you want to serve.",
    nextStepLabel: "Explore LinkedIn B2B",
    solutionHref: "/solutions/linkedin-b2b/",
    solutionName: "LinkedIn B2B",
    prefillText:
      "We sell to other businesses or overseas clients and struggle to reach decision-makers on LinkedIn.",
    whatsappTopic:
      "Hi Tishan, I took the 60-Second Check on your site. We sell to businesses or overseas clients and want to reach decision-makers properly.",
    icon: "building",
  },
];

function OptionIcon({ icon }: { icon: ChallengeOption["icon"] }) {
  switch (icon) {
    case "compass":
      return <Compass className="h-5 w-5" />;
    case "message":
      return <MessageSquareWarning className="h-5 w-5" />;
    case "search":
      return <Search className="h-5 w-5" />;
    case "building":
      return <Building2 className="h-5 w-5" />;
  }
}

export default function CustomerCheck() {
  const [selectedId, setSelectedId] = useState<string>("low-quality-leads");
  const selected =
    CHALLENGE_OPTIONS.find((opt) => opt.id === selectedId) ??
    CHALLENGE_OPTIONS[0];

  function handleDiscussWithTishan(option: ChallengeOption) {
    window.dispatchEvent(
      new CustomEvent("ceoedge:select-challenge", {
        detail: option.prefillText,
      })
    );
    const target = document.getElementById("lets-talk");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="mt-10">
      {/* 4-Card Selector Grid */}
      <div
        role="radiogroup"
        aria-label="Where are you losing customers?"
        className="grid gap-4 sm:grid-cols-2"
      >
        {CHALLENGE_OPTIONS.map((option) => {
          const isSelected = option.id === selected.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedId(option.id)}
              className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 ${
                isSelected
                  ? "border-[#C86D2D] bg-white shadow-md ring-2 ring-[#C86D2D]/20"
                  : "border-[#E6DFD3] bg-white/80 hover:border-[#C86D2D]/50 hover:bg-white"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isSelected
                    ? "bg-[#C86D2D] text-white"
                    : "bg-[#F3EFE7] text-[#1E4D4B] group-hover:bg-[#C86D2D]/15 group-hover:text-[#C86D2D]"
                }`}
              >
                <OptionIcon icon={option.icon} />
              </span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-base font-semibold leading-snug text-[#162032]">
                    &ldquo;{option.label}&rdquo;
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C86D2D]" />
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">
                  {option.shortPrompt}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Instant Plain-English Recommendation Panel */}
      <div
        aria-live="polite"
        className="mt-6 rounded-3xl border border-[#1E4D4B]/20 bg-[#1E4D4B] p-6 text-[#FAF9F6] shadow-lg sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F6C8A8]">
              Tishan&apos;s Honest Recommendation
            </span>
            <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-white">
              {selected.recommendationTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#FAF9F6]/85">
              {selected.recommendationBody}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => handleDiscussWithTishan(selected)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#AD5B22]"
            >
              Discuss this with Tishan
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={buildWhatsAppLink(selected.whatsappTopic)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
              Ask via WhatsApp
            </a>
            <Link
              href={selected.solutionHref}
              className="text-center text-xs font-medium text-[#FAF9F6]/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Read more about {selected.solutionName} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
