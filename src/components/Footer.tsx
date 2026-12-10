import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/config/site";
import { SOLUTIONS_LIST } from "@/data/solutions";

export default function Footer() {
  return (
    <footer className="border-t border-[#E6DFD3] bg-[#162032] text-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Founder Positioning */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C86D2D] text-sm font-bold text-white"
              >
                CE
              </span>
              <span className="font-editorial text-xl font-semibold text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF9F6]/80">
              A founder-led marketing strategy and customer-acquisition
              consultancy helping Sri Lankan SMEs and global businesses attract
              the right buyers with clarity, honesty, and care.
            </p>
            <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-[#FAF9F6]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C86D2D]" />
              <span>{SITE_CONFIG.locationLabel}</span>
            </div>
          </div>

          {/* Explore & Solutions */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/60">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SOLUTIONS_LIST.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/solutions/${item.slug}/`}
                      className="text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                    >
                      {item.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/60">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/#how-we-work"
                    className="text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                  >
                    How We Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/stories/"
                    className="text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                  >
                    Client Stories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about/"
                    className="text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                  >
                    About Tishan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/"
                    className="text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                  >
                    Simple Guides
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/60">
              Speak Directly With Tishan
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#FAF9F6]/90 transition-colors hover:text-[#C86D2D]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <span>WhatsApp: {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C86D2D]" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 break-all text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C86D2D]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#FAF9F6]/80 transition-colors hover:text-[#C86D2D]"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#C86D2D]" />
                  <span>Connect on LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF9F6]/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Led by{" "}
            {SITE_CONFIG.founderName} ({SITE_CONFIG.founderCredentials}).
          </p>
          <p>Built on honest strategy—never empty buzzwords.</p>
        </div>
      </div>
    </footer>
  );
}
