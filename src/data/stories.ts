export interface ClientStory {
  id: string;
  slug: string;
  tag: string;
  clientName: string;
  category: string;
  question: string;
  challenge: string;
  approach: string;
  outcome: string;
  focusAreas: string;
  imageAlt: string;
  websiteUrl?: string;
}

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: "aparakka-products",
    slug: "aparakka-products",
    tag: "01 / Brand & Product Quality",
    clientName: "Aparakka Products",
    category: "Food & Consumer Products",
    question: "How do I know this spice pack is genuinely homemade and pure?",
    challenge:
      "When shoppers browse supermarket shelves or social media feeds crowded with mass-produced spice brands, most packets look the same. Buyers looking for authentic flavour hesitate because they cannot tell which brand uses genuine ingredients and traditional homemade preparation.",
    approach:
      "I built the brand positioning, packaging direction, and social media storytelling around authentic, genuine homemade quality. Showing real preparation standards, ingredient purity, and everyday cooking results gives families confidence to choose Aparakka over generic competitors.",
    outcome:
      "Clear differentiation around authentic homemade quality that builds trust with households and encourages repeat direct orders.",
    focusAreas:
      "Meta Ads & brand building · Authentic product storytelling · WhatsApp ordering",
    imageAlt:
      "A home cook checks her phone while preparing curry beside a packet of Aparakka spices.",
  },
  {
    id: "keepup-elevators",
    slug: "keepup-elevators",
    tag: "02 / Qualified Enquiries",
    clientName: "KeepUp Elevators",
    category: "Elevators & Engineering",
    question: "Could a lift fit in our home, and what will it take?",
    challenge:
      "When a family or builder clicks an ad about home elevators, a basic name and phone form leaves the sales team guessing. Without knowing the building stage, number of floors, or available space, early calls turn into vague price discussions instead of productive consultations.",
    approach:
      "I paired targeted Meta Ads and website landing pages with structured lead forms that ask the right qualifying questions before the enquiry comes in. With clear project details upfront, the team follows up to educate the buyer on suitable options and prepare an accurate quotation.",
    outcome:
      "Better-informed enquiries where the sales team can educate homeowners early and provide accurate, relevant quotations.",
    focusAreas:
      "Meta Ads · Website landing experience · Pre-qualifying lead forms",
    imageAlt:
      "A man and his mother look towards the staircase as they discuss installing a home lift.",
  },
  {
    id: "senodha-foods",
    slug: "senodha-foods",
    tag: "03 / Supplier Approval",
    clientName: "Senodha Foods",
    category: "Food Manufacturing & Wholesale",
    question: "How do I get a trial order approved by purchasing?",
    challenge:
      "In hospitality and office supply, the team member who samples creamer, sugar packets, or mango and guava drink mixes is rarely the person who signs the purchase order. Purchasing managers require clear commercial terms before approving a new supplier.",
    approach:
      "I structured the wholesale enquiry process around a clear, forwardable quotation. Putting per-serving economics, minimum order quantities, product specifications, payment terms, and delivery schedules in one place gives internal buyers everything needed for quick approval.",
    outcome:
      "A streamlined B2B quoting process that equips hospitality and corporate buyers to secure internal purchasing sign-off.",
    focusAreas:
      "Meta Ads & qualified leads · Wholesale lead flow · Forwardable quotation structure",
    imageAlt:
      "A hotel manager compares a sample sachet with a supplier quotation in the dining room.",
  },
  {
    id: "ceo-global",
    slug: "ceo-global",
    tag: "04 / Authority & Trust",
    clientName: "CEO Global",
    category: "Accounting & Tax Advisory",
    question:
      "Can we trust this firm with our company accounts and tax compliance?",
    challenge:
      "Choosing an accounting and tax partner is a high-trust decision. Business owners reviewing potential firms look closely at credibility, professionalism, and visible expertise before sharing sensitive financial records or scheduling a meeting.",
    approach:
      "I aligned CEO Global’s Meta Ads, LinkedIn presence, social media channels, and company profile communications around tax compliance, bookkeeping, and statutory filings. Building a credible, active digital presence reassures business owners before the first consultation even begins.",
    outcome:
      "Stronger corporate authority across social channels and LinkedIn that builds buyer confidence ahead of tax and accounting consultations.",
    focusAreas:
      "Meta Ads & brand building · LinkedIn positioning · Corporate trust building",
    imageAlt:
      "A business owner reviews financial records beside a laptop and calculator at home in the evening.",
  },
  {
    id: "supplementshop",
    slug: "supplementshop",
    tag: "05 / High-Intent Search",
    clientName: "SupplementShop",
    category: "E-Commerce & Fitness Nutrition",
    question: "Where can I buy genuine supplements online with fast delivery?",
    challenge:
      "Fitness buyers searching on Google usually know the exact pre-workout, protein, or supplement they want, but hesitate to buy online due to concerns over counterfeit products, unclear stock availability, or slow checkout processes.",
    approach:
      "I structured targeted Google Search Ads that connect high-intent product searches directly to clean, trustworthy product pages on supplementshop.lk. Clear product details, authenticity reassurance, and smooth online ordering turn active search demand into completed store orders.",
    outcome:
      "High-intent search traffic directed to clear product pages designed to convert ready-to-buy fitness shoppers.",
    focusAreas:
      "Google Search Ads · E-commerce product visibility · Conversion tracking",
    imageAlt:
      "An athlete reviews supplement product details and nutritional information on a phone before ordering online.",
    websiteUrl: "https://supplementshop.lk/",
  },
];
