import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/config/site";
import { SOLUTIONS_LIST } from "@/data/solutions";

export default function Footer() {
  return (
    <footer className="border-t border-[#D2D2D7] bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Founder Positioning */}
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.brandName} — Home`}
              className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/ceo-edge-logo.png"
                alt={`${SITE_CONFIG.brandName} logo`}
                className="h-11 w-auto max-w-[210px] object-contain object-left mix-blend-multiply sm:h-12 sm:max-w-[240px]"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6E6E73]">
              A founder-led marketing strategy and customer-acquisition
              consultancy helping Sri Lankan SMEs and global businesses attract
              the right buyers with clarity, honesty, and care.
            </p>
            <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#6E6E73]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
              <span>{SITE_CONFIG.locationLabel}</span>
            </div>
          </div>

          {/* Explore & Solutions */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SOLUTIONS_LIST.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/solutions/${item.slug}/`}
                      className="text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                    >
                      {item.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/stories/"
                    className="text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                  >
                    Client Stories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/"
                    className="text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                  >
                    Guides &amp; Tools
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about/"
                    className="text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                  >
                    About Tishan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#lets-talk"
                    className="text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                  >
                    Book a Free Call
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy/"
                    className="text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Speak Directly With Tishan
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#0071E3]" />
                  <span>WhatsApp: {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#0071E3]" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 text-[#6E6E73] transition-colors hover:text-[#0071E3] lg:whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0071E3]" />
                  <span className="min-w-0 break-words lg:break-normal">
                    {SITE_CONFIG.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#6E6E73] transition-colors hover:text-[#0071E3]"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#0071E3]" />
                  <span>Connect on LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D2D2D7] pt-6 text-xs text-[#6E6E73] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Led by{" "}
            {SITE_CONFIG.founderName} ({SITE_CONFIG.founderCredentials}).
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy/"
              className="font-medium text-[#1D1D1F] underline underline-offset-4 transition-colors hover:text-[#0071E3]"
            >
              Privacy Policy
            </Link>
            <p>Built on honest strategy, never empty buzzwords.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
