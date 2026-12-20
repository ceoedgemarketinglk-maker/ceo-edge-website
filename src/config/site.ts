export const SITE_URL = "https://ceoedgemarketing.com";

export const WEB3FORMS_ACCESS_KEY: string =
  "4d498c29-237b-476e-bf58-17e7fb494b10";

export const GTM_ID: string = "GTM-MPZNDV26";

export const SITE_CONFIG = {
  brandName: "CEO Edge Marketing",
  founderName: "Tishan Samaranayake",
  founderTitle: "Founder & Lead Strategist",
  founderCredentials: "MBA · BSc Marketing (Sp.) · CIM · SLIM",
  description:
    "Marketing strategy and paid campaign management across Google, Facebook, Instagram and LinkedIn. Work directly with Tishan Samaranayake at CEO Edge Marketing.",
  email: "ceoedgemarketinglk@gmail.com",
  phoneDisplay: "+94 77 150 9042",
  phoneHref: "tel:+94771509042",
  locationLabel: "Colombo, Sri Lanka · Serving clients globally",
  whatsappNumber: "94771509042",
  whatsappUrl:
    "https://wa.me/94771509042?text=" +
    encodeURIComponent(
      "Hi Tishan, I visited CEO Edge Marketing and would like to discuss my business."
    ),
  linkedinUrl: "https://www.linkedin.com/in/tishansamaranayake/",
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
