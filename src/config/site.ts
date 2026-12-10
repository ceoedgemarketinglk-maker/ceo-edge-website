/**
 * Central site configuration for CEO Edge Marketing.
 * Update WEB3FORMS_ACCESS_KEY and SITE_URL here before going live.
 */

export const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

// Update this to your final custom domain (for example, https://ceoedgemarketing.com)
export const SITE_URL = "https://ceoedgemarketing.com";

export const SITE_CONFIG = {
  brandName: "CEO Edge Marketing",
  founderName: "Tishan Samaranayake",
  founderTitle: "Founder & Lead Strategist",
  founderCredentials: "MBA, BSc Marketing (Sp.), CIM, SLIM",
  email: "ceoedgemarketinglk@gmail.com",
  phoneDisplay: "+94 77 150 9042",
  phoneHref: "tel:+94771509042",
  whatsappNumber: "94771509042",
  whatsappDefaultText:
    "Hi Tishan, I visited the CEO Edge Marketing website and would like to discuss growing my business.",
  whatsappUrl:
    "https://wa.me/94771509042?text=Hi%20Tishan%2C%20I%20visited%20the%20CEO%20Edge%20Marketing%20website%20and%20would%20like%20to%20discuss%20growing%20my%20business.",
  linkedinUrl: "https://www.linkedin.com/in/tishansamaranayake/",
  locationLabel:
    "Colombo, Sri Lanka — Partnering with businesses locally & worldwide.",
  shortLocation: "Colombo, Sri Lanka",
  description:
    "Warm, strategy-first customer acquisition and marketing advisory led by Tishan Samaranayake—helping growing businesses in Sri Lanka and worldwide attract the right customers through Google, Meta, and LinkedIn.",
} as const;

export function buildWhatsAppLink(customMessage?: string): string {
  if (!customMessage) {
    return SITE_CONFIG.whatsappUrl;
  }
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    customMessage
  )}`;
}
