import { SITE_CONFIG } from "@/config/site";

export default function FounderPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Subtle Apple-style neutral backdrop */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-[#F5F5F7] via-[#FFFFFF] to-[#E8E8ED]/70"
      />

      <div className="overflow-hidden rounded-[1.75rem] border border-[#D2D2D7] bg-[#FFFFFF] shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tishan-samaranayake.webp"
          alt={`${SITE_CONFIG.founderName}, ${SITE_CONFIG.founderTitle} at ${SITE_CONFIG.brandName}`}
          className="aspect-[4/4.5] w-full object-cover object-top"
        />
      </div>

      {/* Clean floating caption card without dashes */}
      <div className="relative mx-4 -mt-10 rounded-2xl border border-[#D2D2D7] bg-[#FFFFFF]/95 p-4 shadow-sm backdrop-blur-xs sm:mx-6">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0071E3]"
          />
          <div>
            <p className="font-editorial text-base font-semibold text-[#1D1D1F]">
              {SITE_CONFIG.founderName}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#1D1D1F]/80">
              Founder &amp; Marketing Strategist
            </p>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              {SITE_CONFIG.founderCredentials}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
