"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  Mail,
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import {
  SITE_CONFIG,
  WEB3FORMS_ACCESS_KEY,
  buildWhatsAppLink,
} from "@/config/site";

export default function InquirySection() {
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
    function handleSelectChallenge(event: Event) {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setChallenge(customEvent.detail);
        setStatus("idle");
        setHighlighted(true);
        setTimeout(() => setHighlighted(false), 1800);
      }
    }

    window.addEventListener("ceoedge:select-challenge", handleSelectChallenge);
    return () => {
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
    setErrorMessage("");

    if (!name.trim() || !challenge.trim() || !contact.trim()) {
      setErrorMessage(
        "Please share your name, your main challenge, and an email or WhatsApp number so Tishan can reply."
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
          subject: `New Inquiry from ${name} (${business || "Website Visitor"})`,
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
      } else {
        setErrorMessage(
          "Something went wrong sending the form. You can also send this directly to Tishan on WhatsApp or email below."
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "Could not reach the form service right now. Please send your note directly via WhatsApp or email below."
      );
      setStatus("error");
    }
  }

  return (
    <section
      id="lets-talk"
      className="scroll-mt-20 border-t border-[#E6DFD3] bg-[#F3EFE7]/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Warm Personal Note & Direct Links */}
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#1E4D4B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E4D4B]">
              Zero-Pressure Conversation
            </span>
            <h2 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-[#162032] sm:text-4xl">
              Let&apos;s talk about your business—like two real people, not a
              sales pitch.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5568]">
              Tell me briefly where your business stands and what feels stuck.
              I read every message personally and reply with honest thoughts—even
              if that simply means pointing you in the right direction.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-[#E6DFD3] bg-white p-4 transition-all hover:border-[#1E4D4B]/40 hover:shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#1E4D4B]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
                    WhatsApp / Call Directly
                  </div>
                  <div className="text-base font-semibold text-[#162032]">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-[#E6DFD3] bg-white p-4 transition-all hover:border-[#C86D2D]/40 hover:shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C86D2D]/12 text-[#C86D2D]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
                    Email Tishan
                  </div>
                  <div className="truncate text-base font-semibold text-[#162032]">
                    {SITE_CONFIG.email}
                  </div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-[#E6DFD3] bg-white p-4 transition-all hover:border-[#1E4D4B]/40 hover:shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#162032]/8 text-[#162032]">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
                    LinkedIn
                  </div>
                  <div className="text-base font-semibold text-[#162032]">
                    Tishan Samaranayake
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Simple 4-Field Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-md sm:p-8">
              {status === "submitted" ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF2F1] text-[#1E4D4B]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#162032]">
                    Thank you, {name}. Tishan has your note.
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4A5568]">
                    I&apos;ll look over what you shared and reply personally
                    within one business day. If you&apos;d like to chat sooner,
                    feel free to send a quick WhatsApp message.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setName("");
                      setBusiness("");
                      setChallenge("");
                      setContact("");
                    }}
                    className="mt-6 rounded-full border border-[#E6DFD3] px-5 py-2.5 text-sm font-medium text-[#162032] hover:bg-[#FAF9F6]"
                  >
                    Send another note
                  </button>
                </div>
              ) : status === "fallback" ? (
                <div className="py-4">
                  <div className="flex items-start gap-3 rounded-2xl border border-[#1E4D4B]/20 bg-[#EAF2F1] p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D4B]" />
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#162032]">
                        Your note is ready to send!
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4A5568]">
                        The instant web form key isn&apos;t connected yet in{" "}
                        <code className="rounded bg-white px-1.5 py-0.5 text-xs text-[#162032]">
                          src/config/site.ts
                        </code>
                        , so you can send your exact message straight to Tishan
                        in one tap below:
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#E6DFD3] bg-[#FAF9F6] p-4 text-sm text-[#162032]">
                    {compiledMessage}
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppLink(compiledMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E4D4B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#173D3B]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Website Inquiry from ${name || "Business Owner"}`
                      )}&body=${encodeURIComponent(compiledMessage)}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD5B22]"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-xs font-medium text-[#4A5568] underline underline-offset-4 hover:text-[#162032]"
                  >
                    ← Edit my message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#162032]">
                      Start a Friendly Conversation
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5568]">
                      Four quick details—no long questionnaires.
                    </p>
                  </div>

                  {status === "error" && errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-[#C86D2D]/40 bg-[#C86D2D]/10 p-3.5 text-sm text-[#162032]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C86D2D]" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-semibold text-[#162032]"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Kasun Perera"
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD3] bg-[#FAF9F6] px-4 py-3 text-sm text-[#162032] placeholder:text-[#4A5568]/60 focus:border-[#C86D2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D2D]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-business"
                        className="block text-sm font-semibold text-[#162032]"
                      >
                        Business Name / Website
                      </label>
                      <input
                        id="inquiry-business"
                        type="text"
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="e.g., Ceylon Spice Co. or website link"
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD3] bg-[#FAF9F6] px-4 py-3 text-sm text-[#162032] placeholder:text-[#4A5568]/60 focus:border-[#C86D2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D2D]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-challenge"
                      className="block text-sm font-semibold text-[#162032]"
                    >
                      What&apos;s your biggest challenge getting customers right
                      now?
                    </label>
                    <textarea
                      id="inquiry-challenge"
                      rows={4}
                      required
                      value={challenge}
                      onChange={(e) => setChallenge(e.target.value)}
                      placeholder="Tell me briefly what you've tried and where things feel stuck..."
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#162032] placeholder:text-[#4A5568]/60 transition-all focus:border-[#C86D2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D2D]/20 ${
                        highlighted
                          ? "border-[#C86D2D] bg-[#FFF8F3] ring-2 ring-[#C86D2D]/25"
                          : "border-[#E6DFD3] bg-[#FAF9F6]"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-sm font-semibold text-[#162032]"
                    >
                      Email or WhatsApp Number
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="e.g., +94 77 ... or you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-[#E6DFD3] bg-[#FAF9F6] px-4 py-3 text-sm text-[#162032] placeholder:text-[#4A5568]/60 focus:border-[#C86D2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D2D]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#AD5B22] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === "submitting"
                      ? "Sending your note..."
                      : "Send Note to Tishan"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
