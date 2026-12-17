"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import {
  SITE_CONFIG,
  WEB3FORMS_ACCESS_KEY,
  buildWhatsAppLink,
} from "@/config/site";

function pushDataLayerEvent(payload: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    const win = window as Window & {
      dataLayer?: Record<string, unknown>[];
    };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push(payload);
  }
}

export default function InquirySection({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [challenge, setChallenge] = useState("");
  const [contact, setContact] = useState("");
  const [highlighted, setHighlighted] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "fallback" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function handleSelectChallenge(event: Event) {
      const customEvent = event as CustomEvent<string>;
      const chosenSentence = customEvent.detail?.trim();
      if (!chosenSentence) return;

      setChallenge((prev) => {
        const existing = prev.trim();
        if (!existing) return chosenSentence;
        if (existing.includes(chosenSentence)) return prev;
        return `${chosenSentence}\n\n${existing}`;
      });

      setStatus("idle");
      setErrorMessage("");
      setHighlighted(true);
      clearTimeout(timer);
      timer = setTimeout(() => setHighlighted(false), 1800);
    }

    window.addEventListener("ceoedge:select-challenge", handleSelectChallenge);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(
        "ceoedge:select-challenge",
        handleSelectChallenge
      );
    };
  }, []);

  const isKeyConfigured =
    WEB3FORMS_ACCESS_KEY &&
    WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY";

  const compiledMessage = `Hi Tishan, my name is ${name || "[Name]"} from ${
    business || "[Business]"
  }. Biggest challenge: ${challenge || "[Not specified]"}. You can reach me at: ${
    contact || "[Contact]"
  }.`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    setErrorMessage("");

    if (!name.trim() || !challenge.trim() || !contact.trim()) {
      setErrorMessage(
        "Please enter your name, your biggest challenge, and an email address or WhatsApp number."
      );
      setStatus("error");
      return;
    }

    if (!isKeyConfigured) {
      setStatus("fallback");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Call Request from ${name} (${
            business || "Website Visitor"
          })`,
          from_name: "CEO Edge Marketing Website",
          name,
          business,
          challenge,
          contact,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("submitted");
        pushDataLayerEvent({
          event: "lead_form_submit",
          form_name: "inquiry_section",
        });
      } else {
        setErrorMessage(
          "Your request didn’t go through. Please try again or message me on WhatsApp."
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "Your request didn’t go through. Please try again or message me on WhatsApp."
      );
      setStatus("error");
    }
  }

  const content = (
    <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Heading & Direct WhatsApp */}
        <div className="lg:col-span-5">
          <h2 className="font-editorial text-[26px] font-bold leading-tight text-[#1D1D1F] sm:text-3xl">
            Let’s look at your business through your customers’ eyes.
          </h2>
          <p className="mt-3.5 text-base leading-[1.6] text-[#6E6E73]">
            Tell me what you’ve tried and where things feel stuck. We’ll use a
            quick 15-minute intro call to talk through your business and see how
            I can help.
          </p>

          {/* Direct WhatsApp Option */}
          <div className="mt-7">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                pushDataLayerEvent({
                  event: "whatsapp_click",
                  click_location: "inquiry_section",
                })
              }
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#1D1D1F] shadow-2xs transition-colors hover:border-[#0071E3] hover:text-[#0071E3]"
            >
              <MessageCircle className="h-4 w-4 text-[#0071E3]" />
              <span>Prefer WhatsApp? Message me directly</span>
            </a>
          </div>

          {/* Show Engagement Summary only when standalone (not embedded under Homepage Section 06) */}
          {!embedded && (
            <details className="group mt-6 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF] p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#1D1D1F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] [&::-webkit-details-marker]:hidden">
                <span>Other ways to work together</span>
                <ChevronDown className="h-4 w-4 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 border-t border-[#D2D2D7]/70 pt-3 text-sm leading-relaxed text-[#6E6E73]">
                A paid strategy session lasts 60–75 minutes and includes a
                written 90-Day Priority Plan. If you want help putting it into
                practice, we can discuss monthly campaign management. I’ll
                confirm the scope and fee before you decide.
              </p>
            </details>
          )}
        </div>

        {/* Right Column: 4-Field Request Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#D2D2D7] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
            {status === "submitted" ? (
              <div className="py-8 text-center" role="status">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-editorial mt-4 text-xl font-semibold text-[#1D1D1F] sm:text-2xl">
                  Thanks for your request. I’ll be in touch to agree a time for
                  our call.
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setName("");
                    setBusiness("");
                    setChallenge("");
                    setContact("");
                  }}
                  className="mt-6 min-h-[44px] rounded-full border border-[#D2D2D7] px-5 py-2.5 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  Send another request
                </button>
              </div>
            ) : status === "fallback" ? (
              <div className="py-4">
                <div className="flex items-start gap-3 rounded-2xl border border-[#0071E3]/20 bg-[#0071E3]/8 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0071E3]" />
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#1D1D1F]">
                      Your request is ready to send
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6E6E73]">
                      Send your message directly to Tishan on WhatsApp below:
                    </p>
                  </div>
                </div>

                <div className="mt-4 whitespace-pre-line rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4 text-sm text-[#1D1D1F]">
                  {compiledMessage}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppLink(compiledMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      pushDataLayerEvent({
                        event: "whatsapp_click",
                        click_location: "inquiry_fallback",
                      })
                    }
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#005BB5]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-xs font-medium text-[#6E6E73] underline underline-offset-4 hover:text-[#1D1D1F]"
                >
                  Edit my details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {status === "error" && errorMessage && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-[#1D1D1F]"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{errorMessage}</span>
                    </div>
                    <div className="pl-6">
                      <a
                        href={SITE_CONFIG.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0071E3] underline underline-offset-4 hover:text-[#005BB5]"
                      >
                        Chat with me on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Your name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-3 text-base text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-business"
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Business name or website
                    </label>
                    <input
                      id="inquiry-business"
                      type="text"
                      autoComplete="organization"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Business name or website"
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-3 text-base text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-challenge"
                    className="block text-sm font-semibold text-[#1D1D1F]"
                  >
                    What’s your biggest challenge getting customers?
                  </label>
                  <textarea
                    id="inquiry-challenge"
                    rows={4}
                    required
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    placeholder="Tell me what you’ve tried and where things feel stuck..."
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-base text-[#1D1D1F] placeholder:text-[#86868B] transition-all focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 ${
                      highlighted
                        ? "border-[#0071E3] bg-[#0071E3]/5 ring-2 ring-[#0071E3]/20"
                        : "border-[#D2D2D7] bg-[#F5F5F7]"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-sm font-semibold text-[#1D1D1F]"
                  >
                    Email address or WhatsApp number
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Email address or WhatsApp number"
                    className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-3 text-base text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#005BB5] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === "submitting"
                    ? "Sending your request..."
                    : "Book a Free Call"}
                </button>

                <p className="text-center text-xs text-[#6E6E73]">
                  A quick 15-minute intro call, no obligation. Your details go
                  directly to Tishan.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return <div className="py-10 sm:py-14">{content}</div>;
  }

  return (
    <section
      id="lets-talk"
      className="scroll-mt-20 border-t border-[#D2D2D7] bg-[#F5F5F7] py-14 sm:py-20"
    >
      {content}
    </section>
  );
}
