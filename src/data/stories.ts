export interface ClientStory {
  id: string;
  clientName: string;
  category: string;
  region: string;
  challenge: string;
  approach: string;
  outcome: string;
  expandedContext: string;
  highlights: string[];
}

export interface ClientQuote {
  id: string;
  clientName: string;
  businessType: string;
  // Placeholder draft quote — replace with exact verbatim quote text when ready
  quote: string;
  attribution: string;
}

export const CREDIBILITY_BRANDS = [
  "OPPO",
  "New Anthony's Farms",
  "Edinborough",
  "Aparakka Products",
  "Salon Rich",
  "AutoProMax",
  "Matha Land Solutions",
] as const;

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: "aparakka-products",
    clientName: "Aparakka Products",
    category: "Local Spices & Pantry Brand",
    region: "Sri Lanka",
    challenge:
      "Families who tried their spices loved the aroma and quality, yet online posts were mainly bringing casual likes and price checks rather than repeat pantry orders.",
    approach:
      "We focused on how home cooks actually shop: showing real kitchen stories, highlighting purity and sourcing, and giving interested shoppers a quick, clear way to order via WhatsApp without confusion.",
    outcome:
      "Shifted from scattered post boosts to steady weekly household orders and stronger recognition among Sri Lankan shoppers who care about authentic flavor.",
    expandedContext:
      "Instead of pushing discount banners to strangers, we rebuilt how Aparakka Products introduced itself online—focusing on heritage, everyday cooking moments, and clear pack sizes so first-time buyers felt confident trying a trusted Sri Lankan brand.",
    highlights: [
      "Clearer product storytelling centered on purity and everyday home cooking",
      "Simple WhatsApp ordering flow that answered pack and delivery questions upfront",
      "Consistent brand trust that encouraged repeat orders rather than one-off inquiries",
    ],
  },
  {
    id: "salon-rich",
    clientName: "Salon Rich",
    category: "Beauty, Hair & Personal Care",
    region: "Sri Lanka",
    challenge:
      "Promotions were bringing a flood of inbox messages asking 'price?' from people who rarely booked an appointment or showed up at the salon.",
    approach:
      "We spoke directly to clients looking for care, confidence, and genuine results—pairing honest service explanations with consultation-friendly WhatsApp booking prompts.",
    outcome:
      "Fewer time-wasting price inquiries and a steadier calendar of serious clients ready to book full treatments and return regularly.",
    expandedContext:
      "Salon services are deeply personal—people do not choose someone for their hair or skin based on the cheapest price alone. By showing real expertise, warm hospitality, and clear expectations before the first message, Salon Rich attracted clients who valued quality.",
    highlights: [
      "Moved away from generic discount posts toward trust-building service stories",
      "Structured inquiry prompts so clients shared what they needed before booking",
      "Higher quality appointments and stronger repeat visits",
    ],
  },
  {
    id: "autopromax-real-estate",
    clientName: "AutoProMax & Matha Land Solutions",
    category: "Automotive & Real Estate Services",
    region: "Sri Lanka & High-Consideration Buyers",
    challenge:
      "High-value buyers take weeks to research and compare before committing, and generic ads were attracting curiosity clicks rather than genuinely ready buyers.",
    approach:
      "We met buyers at their moment of active search on Google and supported their research on social channels with transparent details, clear location context, and direct advisor follow-up.",
    outcome:
      "Consistent inquiries from buyers who had already done their homework and were ready for an honest conversation, inspection, or viewing.",
    expandedContext:
      "When someone is buying land, property, or specialist automotive services, trust is everything. We aligned what buyers searched for on Google with clear, reassuring landing information and prompt personal follow-up so serious prospects never felt ignored.",
    highlights: [
      "Showed up when high-intent buyers actively searched for solutions on Google",
      "Provided transparent details upfront to filter out casual window-shoppers",
      "Smooth handoff from online inquiry to phone call, WhatsApp, or site visit",
    ],
  },
];

export const CLIENT_QUOTES: ClientQuote[] = [
  {
    id: "quote-salon-rich",
    clientName: "Salon Rich",
    businessType: "Beauty & Hair Care",
    // Placeholder draft quote — replace with exact verbatim wording from Salon Rich if desired
    quote:
      "Before working with Tishan, we spent money boosting posts and spent hours replying to messages that went nowhere. Once we changed how we explained our services and guided people to book, we started getting clients who actually respected our work and booked properly.",
    attribution: "Salon Rich — Leadership Team",
  },
  {
    id: "quote-aparakka",
    clientName: "Aparakka Products",
    businessType: "Sri Lankan Spices & Food Products",
    // Placeholder draft quote — replace with exact verbatim wording from Aparakka Products if desired
    quote:
      "Tishan took the time to understand our products and the Sri Lankan families we serve. Instead of complicated marketing talk, he gave us clear, practical direction that helped genuine buyers discover us and order with confidence.",
    attribution: "Aparakka Products — Founder Team",
  },
];
