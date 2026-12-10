import fs from "fs";
import path from "path";
import { SITE_CONFIG } from "@/config/site";

/**
 * Automatically serves /images/tishan-founder.jpg as soon as you place
 * your real photo at public/images/tishan-founder.jpg and rebuild.
 * Until then, displays the bespoke SVG avatar so there are zero broken images.
 */
export default function FounderPortrait() {
  const realPhotoPath = path.join(
    process.cwd(),
    "public",
    "images",
    "tishan-founder.jpg"
  );
  const hasRealPhoto = fs.existsSync(realPhotoPath);
  const imageSrc = hasRealPhoto
    ? "/images/tishan-founder.jpg"
    : "/images/tishan-founder-placeholder.svg";

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Decorative soft warm backdrop */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-[#C86D2D]/15 via-[#FAF9F6] to-[#1E4D4B]/15"
      />

      <div className="overflow-hidden rounded-[1.75rem] border border-[#E6DFD3] bg-white shadow-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={`${SITE_CONFIG.founderName} — ${SITE_CONFIG.founderTitle} at ${SITE_CONFIG.brandName}`}
          className="aspect-[4/4.6] w-full object-cover object-top"
        />
      </div>

      {/* Warm floating caption card */}
      <div className="relative mx-4 -mt-10 rounded-2xl border border-[#E6DFD3] bg-white/95 p-4 shadow-md backdrop-blur-xs sm:mx-6">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#C86D2D]"
          />
          <div>
            <p className="font-editorial text-base font-semibold text-[#162032]">
              {SITE_CONFIG.founderName} — Founder &amp; Strategist
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#1E4D4B]">
              {SITE_CONFIG.founderCredentials}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
