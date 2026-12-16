"use client";

import { useState } from "react";
import { Check, Copy, FileText, Layers, Printer, RotateCcw } from "lucide-react";

interface CustomerWorksheetState {
  customerType: string;
  triggerEvent: string;
  alternative: string;
  profitAndCapacity: string;
  proofNeeded: string;
}

interface ContentRow {
  question: string;
  explanation: string;
  format: string;
  nextStep: string;
}

const INITIAL_CUSTOMER_STATE: CustomerWorksheetState = {
  customerType: "",
  triggerEvent: "",
  alternative: "",
  profitAndCapacity: "",
  proofNeeded: "",
};

const INITIAL_CONTENT_ROWS: ContentRow[] = [
  {
    question: "How do I know this is suitable for my home or business?",
    explanation: "Outline exact conditions where our solution fits best.",
    format: "4-slide suitability checklist",
    nextStep: "Message with basic project details",
  },
  {
    question: "",
    explanation: "",
    format: "",
    nextStep: "",
  },
  {
    question: "",
    explanation: "",
    format: "",
    nextStep: "",
  },
];

export default function GuidesWorksheets() {
  const [activeTool, setActiveTool] = useState<"customer" | "content">(
    "customer"
  );
  const [customerData, setCustomerData] = useState<CustomerWorksheetState>(
    INITIAL_CUSTOMER_STATE
  );
  const [contentRows, setContentRows] =
    useState<ContentRow[]>(INITIAL_CONTENT_ROWS);
  const [copied, setCopied] = useState(false);

  function updateContentRow(
    index: number,
    field: keyof ContentRow,
    value: string
  ) {
    setContentRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  }

  function handleReset() {
    if (activeTool === "customer") {
      setCustomerData(INITIAL_CUSTOMER_STATE);
    } else {
      setContentRows(INITIAL_CONTENT_ROWS);
    }
  }

  function handleCopy() {
    let summary = "";
    if (activeTool === "customer") {
      summary = [
        "CUSTOMER FOCUS WORKSHEET (CEO Edge Marketing)",
        `1. Priority Customer Situation: ${customerData.customerType || "Not filled"}`,
        `2. Buying Trigger: ${customerData.triggerEvent || "Not filled"}`,
        `3. Main Alternative Considered: ${customerData.alternative || "Not filled"}`,
        `4. Margin & Delivery Capacity Check: ${customerData.profitAndCapacity || "Not filled"}`,
        `5. Key Proof Needed Before Buying: ${customerData.proofNeeded || "Not filled"}`,
      ].join("\n");
    } else {
      const filledRows = contentRows
        .map(
          (row, idx) =>
            `Topic ${idx + 1}\n- Customer Question: ${row.question || "Not filled"}\n- Practical Explanation: ${row.explanation || "Not filled"}\n- Format: ${row.format || "Not filled"}\n- Next Step: ${row.nextStep || "Not filled"}`
        )
        .join("\n\n");
      summary = `CUSTOMER QUESTION TO CONTENT PLANNER (CEO Edge Marketing)\n\n${filledRows}`;
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(summary).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  }

  function handlePrint() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  return (
    <div
      id="planning-tools"
      className="mt-10 scroll-mt-24 rounded-[2rem] border border-[#D2D2D7] bg-[#FFFFFF] p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#D2D2D7] pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            Interactive Planning Tools · Free to Use
          </span>
          <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
            Put the ideas to work right here.
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E6E73]">
            Fill out either worksheet directly in your browser with no signup
            required, then copy your notes or save a clean PDF copy for your
            team.
          </p>
        </div>

        {/* Tool Switcher */}
        <div className="inline-flex rounded-full border border-[#D2D2D7] bg-[#F5F5F7] p-1">
          <button
            type="button"
            onClick={() => setActiveTool("customer")}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeTool === "customer"
                ? "bg-[#0071E3] text-white shadow-xs"
                : "text-[#1D1D1F] hover:text-[#0071E3]"
            }`}
          >
            <FileText className="h-4 w-4" />
            Customer Focus
          </button>
          <button
            type="button"
            onClick={() => setActiveTool("content")}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeTool === "content"
                ? "bg-[#0071E3] text-white shadow-xs"
                : "text-[#1D1D1F] hover:text-[#0071E3]"
            }`}
          >
            <Layers className="h-4 w-4" />
            Content Planner
          </button>
        </div>
      </div>

      {/* TOOL 1: CUSTOMER FOCUS WORKSHEET */}
      {activeTool === "customer" && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="ws-customer-type"
                className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]"
              >
                1. Priority Customer Situation
              </label>
              <p className="mt-1 text-xs text-[#6E6E73]">
                Describe the specific buyer group or business type you serve
                best.
              </p>
              <textarea
                id="ws-customer-type"
                rows={3}
                value={customerData.customerType}
                onChange={(e) =>
                  setCustomerData({
                    ...customerData,
                    customerType: e.target.value,
                  })
                }
                placeholder="Example: Boutique hotels and corporate offices ordering recurring monthly pantry supplies."
                className="mt-2 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ws-trigger"
                className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]"
              >
                2. What Triggered Their Search?
              </label>
              <p className="mt-1 text-xs text-[#6E6E73]">
                What problem or deadline pushes them to act right now?
              </p>
              <textarea
                id="ws-trigger"
                rows={3}
                value={customerData.triggerEvent}
                onChange={(e) =>
                  setCustomerData({
                    ...customerData,
                    triggerEvent: e.target.value,
                  })
                }
                placeholder="Example: Current supplier missed deliveries or quality became inconsistent."
                className="mt-2 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ws-alternative"
                className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]"
              >
                3. Main Alternative They Compare
              </label>
              <p className="mt-1 text-xs text-[#6E6E73]">
                What would they do if they did not buy from your business?
              </p>
              <textarea
                id="ws-alternative"
                rows={3}
                value={customerData.alternative}
                onChange={(e) =>
                  setCustomerData({
                    ...customerData,
                    alternative: e.target.value,
                  })
                }
                placeholder="Example: Buying generic supermarket packs or sticking with an unreliable low cost vendor."
                className="mt-2 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ws-capacity"
                className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]"
              >
                4. Margin &amp; Delivery Capacity Check
              </label>
              <p className="mt-1 text-xs text-[#6E6E73]">
                Is the work profitable after delivery costs and staff hours?
              </p>
              <textarea
                id="ws-capacity"
                rows={3}
                value={customerData.profitAndCapacity}
                onChange={(e) =>
                  setCustomerData({
                    ...customerData,
                    profitAndCapacity: e.target.value,
                  })
                }
                placeholder="Example: Healthy repeat margin; team can onboard 4 new monthly accounts without delays."
                className="mt-2 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ws-proof"
              className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]"
            >
              5. Proof &amp; Information Needed Before Buying
            </label>
            <p className="mt-1 text-xs text-[#6E6E73]">
              What must the buyer or their manager see before feeling safe to
              proceed?
            </p>
            <textarea
              id="ws-proof"
              rows={2}
              value={customerData.proofNeeded}
              onChange={(e) =>
                setCustomerData({
                  ...customerData,
                  proofNeeded: e.target.value,
                })
              }
              placeholder="Example: Unit price per serving, minimum order quantity, delivery schedule and product samples."
              className="mt-2 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* TOOL 2: QUESTION TO CONTENT PLANNER */}
      {activeTool === "content" && (
        <div className="mt-6 space-y-4">
          <p className="text-xs font-medium text-[#6E6E73]">
            Row 1 includes a sample entry. Edit it or complete Rows 2 and 3 with
            real questions from your WhatsApp chats, emails or sales calls.
          </p>

          <div className="space-y-4">
            {contentRows.map((row, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4 sm:p-5"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                  Content Topic 0{index + 1}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label
                      htmlFor={`cp-q-${index}`}
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F]"
                    >
                      Customer Question
                    </label>
                    <input
                      id={`cp-q-${index}`}
                      type="text"
                      value={row.question}
                      onChange={(e) =>
                        updateContentRow(index, "question", e.target.value)
                      }
                      placeholder="What do buyers ask?"
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`cp-e-${index}`}
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F]"
                    >
                      Useful Explanation
                    </label>
                    <input
                      id={`cp-e-${index}`}
                      type="text"
                      value={row.explanation}
                      onChange={(e) =>
                        updateContentRow(index, "explanation", e.target.value)
                      }
                      placeholder="Key point to clarify"
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`cp-f-${index}`}
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F]"
                    >
                      Format &amp; Channel
                    </label>
                    <input
                      id={`cp-f-${index}`}
                      type="text"
                      value={row.format}
                      onChange={(e) =>
                        updateContentRow(index, "format", e.target.value)
                      }
                      placeholder="Reel, carousel, guide..."
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`cp-n-${index}`}
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F]"
                    >
                      Clear Next Step
                    </label>
                    <input
                      id={`cp-n-${index}`}
                      type="text"
                      value={row.nextStep}
                      onChange={(e) =>
                        updateContentRow(index, "nextStep", e.target.value)
                      }
                      placeholder="Quote, WhatsApp, visit..."
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WORKSHEET ACTIONS */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D2D2D7] pt-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#005BB5] sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Notes
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-5 py-2.5 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3] sm:text-sm"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear fields
        </button>
      </div>
    </div>
  );
}
