import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Handshake,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import FounderPortrait from "@/components/FounderPortrait";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: `About ${SITE_CONFIG.founderName} | ${SITE_CONFIG.brandName}`,
  description:
    "Meet Tishan Samaranayake—Founder & Lead Strategist of CEO Edge Marketing—combining MBA, BSc Marketing (USJ), CIM & SLIM grounding with personal, plain-English advisory.",
  path: "/about",
});

const ETHOS_PILLARS = [
  {
    title: "Strategy before spending",
    description:
      "We never rush you into buying ads just to show activity. First we make sure your message, offer, and inquiry path actually make sense to a real buyer.",
    icon: Sparkles,
  },
  {
    title: "Founder-to-founder honesty",
    description:
      "When you work with CEO Edge Marketing, you work directly with me—not an account coordinator reading off a template. If something isn't right for your business stage, I'll tell you plainly.",
    icon: Handshake,
  },
  {
    title: "Global standards, local heartbeat",
    description:
      "From Colombo family businesses and SMEs to overseas service brands, we pair formal marketing discipline with an intuitive understanding of how real people talk, trust, and buy.",
    icon: Award,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero / Founder Intro */}
      <section className="border-b border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD3] bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1E4D4B]">
                <span className="h-2 w-2 rounded-full bg-[#C86D2D]" />
                ABOUT TISHAN &amp; CEO EDGE MARKETING
              </p>
              <h1 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-[#162032] sm:text-5xl">
                Big-brand strategic rigor—delivered like a trusted advisor over
                coffee.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#4A5568]">
                I started {SITE_CONFIG.brandName} because too many capable
                business owners were being overwhelmed by agency jargon, flashy
                promises, and wasted ad budgets—when what they really needed
                was someone who took the time to understand their customers.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E4D4B]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  Connect With Tishan on LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#162032]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#162032] transition-colors hover:bg-[#F3EFE7]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E4D4B]" />
                  Message on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <FounderPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* Human Story & Background */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-semibold text-[#162032]">
            Why I built CEO Edge Marketing
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#4A5568]">
            <p>
              Across my years studying marketing formally—completing my{" "}
              <strong className="font-semibold text-[#162032]">
                BSc in Marketing (Special) at the University of Sri
                Jayewardenepura (USJ)
              </strong>
              , earning my{" "}
              <strong className="font-semibold text-[#162032]">
                MBA from the University of Colombo
              </strong>
              , and completing professional qualifications with{" "}
              <strong className="font-semibold text-[#162032]">
                CIM (UK) and SLIM
              </strong>
              —one lesson stood above everything else: marketing only works when
              it starts with human behaviour.
            </p>
            <p>
              Whether working alongside established names like OPPO, New
              Anthony&apos;s Farms, and Edinborough, or sitting down with
              ambitious Sri Lankan SMEs like Aparakka Products, Salon Rich,
              AutoProMax, and Matha Land Solutions, the core challenge is
              always the same:
            </p>
            <p className="rounded-2xl border-l-4 border-[#C86D2D] bg-[#FAF9F6] p-5 font-editorial text-lg text-[#162032]">
              &ldquo;How do we bridge the gap between a genuinely good business
              and a cautious customer who doesn&apos;t trust you yet?&rdquo;
            </p>
            <p>
              Too often, growing businesses either get brushed off by large
              agencies or sold quick-fix ad packages by freelancers who never
              ask about your margins, your sales process, or why your customers
              say yes.
            </p>
            <p>
              CEO Edge Marketing exists to give SMEs and global service founders
              the same calibre of strategic thinking—without the corporate
              stiffness, hidden layers, or confusing vocabulary.
            </p>
          </div>
        </div>
      </section>

      {/* How We Work With You Ethos */}
      <section className="border-t border-[#E6DFD3] bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1E4D4B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E4D4B]">
              How We Work With You
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#162032]">
              Three promises I keep on every engagement
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ETHOS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#E6DFD3] bg-white p-7 shadow-2xs"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EFE7] text-[#C86D2D]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-editorial mt-5 text-xl font-semibold text-[#162032]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#1E4D4B] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
                Ready for a straightforward conversation?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/85">
                Tell me what you&apos;re building—locally in Sri Lanka or
                internationally—and let&apos;s explore the cleanest path forward.
              </p>
            </div>
            <Link
              href="/#lets-talk"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C86D2D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD5B22]"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
