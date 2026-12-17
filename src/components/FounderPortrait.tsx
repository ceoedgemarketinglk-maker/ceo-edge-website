import { SITE_CONFIG } from "@/config/site";

export default function FounderPortrait() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div className="overflow-hidden rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tishan-samaranayake.webp"
          alt={`${SITE_CONFIG.founderName}, ${SITE_CONFIG.founderTitle} at ${SITE_CONFIG.brandName}`}
          className="aspect-[4/4.5] w-full object-cover object-top"
        />
      </div>

      <figcaption className="mt-3 text-sm text-[#6E6E73]">
        <span className="font-medium text-[#1D1D1F]">
          {SITE_CONFIG.founderName}
        </span>
        {" · Founder & Marketing Strategist"}
      </figcaption>
    </figure>
  );
}
