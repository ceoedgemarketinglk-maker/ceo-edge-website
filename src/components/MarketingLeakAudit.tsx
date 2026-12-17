"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Eye,
  Filter,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

interface AuditStage {
  id: string;
  step: string;
  name: string;
  subtitle: string;
  question: string;
  symptom: string;
  hiddenLeak: string;
  whatICheck: string[];
  prefillMessage: string;
  icon: LucideIcon;
}

const AUDIT_STAGES: AuditStage[] = [
  {
    id: "attraction",
    step: "01",
    name: "Attraction",
    subtitle: "Visibility & Targeting",
    question: "Are the right people discovering your business?",
    symptom:
      "You are boosting posts or running ads, getting likes, clicks, or random 'price?' messages, but very few serious buyers ever reach out.",
    hiddenLeak:
      "Broad targeting and weak search intent attract browsers instead of buyers who are ready to solve a real problem.",
    whatICheck: [
      "Whether your Google and Meta campaigns reach active buyer intent or passive scrollers",
      "Which keywords, audiences, or placements are quietly draining your daily budget",
    ],
    prefillMessage:
      "Hi Tishan, I think our biggest leak is at Stage 01 (Attraction). We are spending on marketing, but we aren't reaching enough serious, ready-to-buy customers.",
    icon: Eye,
  },
  {
    id: "interest",
    step: "02",
    name: "Interest",
    subtitle: "Offer & Messaging",
    question: "Does your message give buyers a clear reason to choose you?",
    symptom:
      "People visit your page or profile, look around, and leave without asking a single question—or they only compare you on cheapest price.",
    hiddenLeak:
      "When your offer sounds similar to every competitor, buyers hesitate because they cannot see why your business is the safer choice.",
    whatICheck: [
      "Whether your headline and offer answer the exact doubts a first-time buyer has",
      "How clearly your proof, experience, and value stand out before you ask for a sale",
    ],
    prefillMessage:
      "Hi Tishan, I think our biggest leak is at Stage 02 (Interest). People see our business, but our messaging or offer isn't convincing enough to make them enquire.",
    icon: MessageSquare,
  },
  {
    id: "conversion",
    step: "03",
    name: "Conversion",
    subtitle: "Website & Enquiry Flow",
    question:
      "Is your website or WhatsApp process turning interest into sales?",
    symptom:
      "You receive enquiries or website visits, yet too many conversations go quiet before turning into confirmed bookings or paying clients.",
    hiddenLeak:
      "Slow replies, confusing landing pages, or a disconnected handoff between your ad and your WhatsApp follow-up cool down warm leads.",
    whatICheck: [
      "Where visitors drop off on your website or landing pages before submitting a form",
      "How fast and smoothly WhatsApp and phone enquiries are followed up after first contact",
    ],
    prefillMessage:
      "Hi Tishan, I think our biggest leak is at Stage 03 (Conversion). We get enquiries and traffic, but we are struggling to turn them into paying customers.",
    icon: Filter,
  },
  {
    id: "measurement",
    step: "04",
    name: "Measurement",
    subtitle: "Tracking & Decisions",
    question: "Can you see which marketing spend actually brings customers?",
    symptom:
      "You receive monthly reports full of reach, clicks, and impressions, but you still cannot tell which campaign actually produced revenue.",
    hiddenLeak:
      "Without tracking tied to qualified leads and real sales, profitable campaigns get paused while underperforming ones keep spending.",
    whatICheck: [
      "Whether Google Tag Manager, GA4, and ad pixels track real leads rather than surface clicks",
      "How your monthly spend maps back to qualified enquiries and actual customer acquisition",
    ],
    prefillMessage:
      "Hi Tishan, I think our biggest leak is at Stage 04 (Measurement). We are investing in marketing, but we don't have clear visibility into what is actually bringing customers.",
    icon: BarChart3,
  },
];

function AuditDetailPanel({
  stage,
  onSelectLeak,
  panelId,
  labelledBy,
}: {
  stage: AuditStage;
  onSelectLeak: (prefill: string) => void;
  panelId?: string;
  labelledBy?: string;
}) {
  const CurrentIcon = stage.icon;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={labelledBy}
      className="rounded-3xl border border-[#D2D2D7] bg-[#F5F5F7] p-6 sm:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Side: Symptom & Root Cause */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            <CurrentIcon className="h-4 w-4" />
            <span>
              Stage {stage.step} · {stage.name} ({stage.subtitle})
            </span>
          </div>

          <h3 className="font-editorial mt-3 text-2xl font-bold text-[#1D1D1F] sm:text-3xl">
            {stage.question}
          </h3>

          <div className="mt-5 space-y-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                What This Looks Like in Your Business
              </div>
              <p className="mt-1 text-base leading-[1.6] text-[#1D1D1F]">
                {stage.symptom}
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Where the Leak Usually Hides
              </div>
              <p className="mt-1 text-base leading-[1.6] text-[#6E6E73]">
                {stage.hiddenLeak}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: What I Check & One-Click Form Prefill */}
        <div className="rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
            What I Check First
          </div>

          <ul className="mt-4 space-y-3">
            {stage.whatICheck.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1D1D1F]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onSelectLeak(stage.prefillMessage)}
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#005BB5]"
          >
            <span>Book a Free Call</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="mt-2.5 text-center text-xs text-[#6E6E73]">
            Pre-fills this stage in the form below.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MarketingLeakAudit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const baseId = useId();
  const current = AUDIT_STAGES[activeIndex];

  function handleSelect(index: number) {
    setActiveIndex(index);
    const id = AUDIT_STAGES[index].id;

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        itemRefs.current[id]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  }

  function handleSelectLeak(prefill: string) {
    window.dispatchEvent(
      new CustomEvent("ceoedge:select-challenge", { detail: prefill })
    );
    document
      .getElementById("lets-talk")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="mt-10">
      {/* MOBILE LAYOUT: Inline Reveal Directly Below Selected Stage */}
      <div className="space-y-3 lg:hidden">
        {AUDIT_STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isSelected = index === activeIndex;

          return (
            <div
              key={stage.id}
              ref={(el) => {
                itemRefs.current[stage.id] = el;
              }}
              className="scroll-mt-24"
            >
              <button
                type="button"
                aria-expanded={isSelected}
                onClick={() => handleSelect(index)}
                className={`flex min-h-[44px] w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isSelected
                    ? "border-[#0071E3] bg-[#0071E3] text-white"
                    : "border-[#D2D2D7] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#0071E3]/50 hover:bg-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "border border-[#D2D2D7] bg-[#FFFFFF] text-[#0071E3]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isSelected ? "text-white/85" : "text-[#6E6E73]"
                      }`}
                    >
                      {stage.subtitle}
                    </div>
                    <div className="font-editorial text-lg font-semibold">
                      {stage.name}
                    </div>
                  </div>
                </div>
                <span
                  className={`font-editorial text-lg font-semibold ${
                    isSelected ? "text-white/80" : "text-[#1D1D1F]/30"
                  }`}
                >
                  {stage.step}
                </span>
              </button>

              {isSelected && (
                <div className="mt-3">
                  <AuditDetailPanel
                    stage={stage}
                    onSelectLeak={handleSelectLeak}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP LAYOUT: 4-Column Tab Selector + Active Panel */}
      <div className="hidden lg:block">
        <div
          role="tablist"
          aria-label="Marketing Leak Audit Stages"
          className="grid gap-3 lg:grid-cols-4"
        >
          {AUDIT_STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const isSelected = index === activeIndex;

            return (
              <button
                key={stage.id}
                id={`${baseId}-tab-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                onClick={() => handleSelect(index)}
                className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 ${
                  isSelected
                    ? "border-[#0071E3] bg-[#0071E3] text-white shadow-sm"
                    : "border-[#D2D2D7] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#0071E3]/50 hover:bg-[#FFFFFF]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "border border-[#D2D2D7] bg-[#FFFFFF] text-[#0071E3]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`font-editorial text-xl font-semibold ${
                      isSelected ? "text-white/80" : "text-[#1D1D1F]/30"
                    }`}
                  >
                    {stage.step}
                  </span>
                </div>

                <div
                  className={`mt-4 text-[11px] font-semibold uppercase tracking-wider ${
                    isSelected ? "text-white/85" : "text-[#6E6E73]"
                  }`}
                >
                  {stage.subtitle}
                </div>
                <div className="font-editorial mt-0.5 text-lg font-semibold">
                  {stage.name}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <AuditDetailPanel
            stage={current}
            onSelectLeak={handleSelectLeak}
            panelId={`${baseId}-panel`}
            labelledBy={`${baseId}-tab-${current.id}`}
          />
        </div>
      </div>
    </div>
  );
}
