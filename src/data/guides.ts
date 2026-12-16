export interface GuideSection {
  heading: string;
  paragraphs: string[];
  relatedLink?: {
    label: string;
    href: string;
  };
}

export interface GuideComparisonRow {
  platform: string;
  bestFor: string;
  commercialCheck: string;
}

export interface GuideProofLink {
  clientName: string;
  context: string;
  href: string;
}

export interface Guide {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  description: string;
  cardDescription: string;
  cardCta: string;
  readTime: string;
  updatedAt: string;
  intro: string[];
  comparisonTable?: GuideComparisonRow[];
  sections: GuideSection[];
  checklist: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: string[];
    outro: string;
  };
  proofLinks: GuideProofLink[];
  closing: {
    heading: string;
    body: string;
    ctaLabel: string;
  };
  relatedLinks: {
    label: string;
    description: string;
    href: string;
  }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "why-boosting-facebook-posts-rarely-brings-sales",
    category: "Advertising decisions",
    title: "Boosting Facebook posts but not getting sales?",
    seoTitle: "Facebook Boosts Not Bringing Sales? | CEO Edge Marketing",
    description:
      "Getting likes and messages but few sales from boosted Facebook posts? Check your goal, offer, enquiries and follow up before spending more.",
    cardDescription:
      "Likes and messages can look encouraging without leading to paid work. Learn what to check in your promotion, offer and follow up before spending more.",
    cardCta: "Read the guide",
    readTime: "4 min read",
    updatedAt: "2026-12-16",
    intro: [
      "You pay to promote a post. More people see it, reactions arrive and a few ask for the price. When you look at confirmed orders or paid work, the result is far less clear.",
      "Before spending again, find out which stage stalled. Was the promotion reaching unsuitable people? Was the offer unclear? Or did suitable customers enquire and stop?",
      "The Boost button alone cannot answer those questions.",
    ],
    sections: [
      {
        heading: "First, check what you asked the promotion to achieve",
        paragraphs: [
          "Boosted posts are advertisements, and the available goals depend on the post and account setup. A promotion designed to attract engagement should not be judged as though it was configured to generate completed purchases.",
          "Check the goal and destination selected in your promotion, then compare the reported metric against what your business actually needed. A reaction, a website visit, a message and a confirmed order are four very different outcomes.",
          "If people message you, look beyond the raw message count. Were they asking about something you sell? Could you serve their location? Did they understand the realistic price range?",
        ],
      },
      {
        heading: "Make the offer clear before changing the ad setup",
        paragraphs: [
          "A post can attract attention while leaving practical buying questions unanswered. Look at your post as someone seeing your business for the first time. Can they tell who the offer is for, what is included and what to do next?",
          "Suppose a wholesale food supplier promotes quality products at great prices. A hotel buyer has very little to evaluate. Pack sizes, minimum order quantities, delivery coverage and a clear way to request a quote make the offer far easier to act on.",
          "You do not need to cram every detail into one caption. You do need a clean connection between the post and the landing page or WhatsApp conversation that follows.",
        ],
        relatedLink: {
          label: "See how Aparakka Products positioned authentic quality for repeat orders",
          href: "/stories/#aparakka-products",
        },
      },
      {
        heading: "Follow the enquiry all the way through",
        paragraphs: [
          "Open a sample of recent conversations. Write down what each person asked, what your team replied and whether the chat moved to a clear next step.",
          "Buyers may repeatedly ask whether delivery is included. The quoted price may sit far above what the post led them to expect. Or the promotion may be drawing enquiries for a service you do not offer.",
          "Each of those issues calls for a different fix. Increasing the ad budget will not solve an unclear quote or a slow reply.",
        ],
      },
      {
        heading: "When Meta Ads Manager makes more sense",
        paragraphs: [
          "Meta Ads Manager gives you tighter campaign controls, structured lead forms, custom conversion tracking and clearer reporting. It is usually the better choice when you need qualified leads, online sales, multiple creatives or deliberate testing.",
          "Moving a weak offer into Ads Manager will not automatically fix results. Any campaign still needs the right objective, believable creative, a clear destination and a reliable follow up process.",
          "Boosting still has a place when its goal matches a defined purpose, such as keeping an active post visible to an existing local audience. The real test is whether that promotion contributes to actual revenue.",
        ],
        relatedLink: {
          label: "See how KeepUp Elevators used Meta lead forms to qualify enquiries upfront",
          href: "/stories/#keepup-elevators",
        },
      },
    ],
    checklist: {
      eyebrow: "5 Minute Self Check",
      heading: "What to check before your next promotion",
      intro:
        "Pick one recent boosted post or Meta promotion and write down these four facts:",
      items: [
        "The exact goal and destination selected when you set up the promotion.",
        "Total amount spent on the promotion.",
        "How many relevant enquiries or attributable orders it produced.",
        "The exact point where suitable prospects stopped replying.",
      ],
      outro:
        "If sales attribution is unclear, mark it as unknown instead of counting every sale that week as an ad result. Use what you find to fix one bottleneck first: the goal, the offer, the destination or the reply process.",
    },
    proofLinks: [
      {
        clientName: "Aparakka Products",
        context:
          "Connecting product storytelling and Meta campaigns to a smooth WhatsApp ordering journey.",
        href: "/stories/#aparakka-products",
      },
      {
        clientName: "KeepUp Elevators",
        context:
          "Pairing Meta Ads with qualifying lead questions so early calls lead to accurate quotations.",
        href: "/stories/#keepup-elevators",
      },
    ],
    closing: {
      heading: "Want to pinpoint what to fix first?",
      body: "Tell me what you promoted and what happened after people clicked or messaged. We will look at where enquiries are dropping off and decide the smartest change to make next.",
      ctaLabel: "Discuss your campaign with Tishan",
    },
    relatedLinks: [
      {
        label: "Meta Growth Solution",
        description:
          "Structured Facebook and Instagram campaigns built around buyer trust and qualified enquiries.",
        href: "/solutions/meta-growth/",
      },
      {
        label: "Why do customers stop replying after an enquiry?",
        description:
          "Review five practical points in your website and WhatsApp reply process.",
        href: "/guides/why-website-and-whatsapp-inquiries-stop-replying/",
      },
    ],
  },
  {
    slug: "google-vs-meta-vs-linkedin",
    category: "Choosing where to invest",
    title: "Google, Meta or LinkedIn: where should you start?",
    seoTitle: "Google vs Meta vs LinkedIn Ads | CEO Edge Marketing",
    description:
      "Compare Google, Meta and LinkedIn advertising using customer intent, budget, deal value and follow up capacity to pick a sensible starting point.",
    cardDescription:
      "The right starting point depends on how customers find you, what you sell and what a new customer is worth. Compare the options before splitting your budget.",
    cardCta: "Compare the options",
    readTime: "5 min read",
    updatedAt: "2026-12-16",
    intro: [
      "You do not need to run ads on every platform to grow. You need to understand how a suitable customer finds, evaluates and decides to buy what you sell.",
      "Start with the buying situation. Are customers already searching for your solution? Do they need to see the offer before recognising its value? Or does the purchase involve several decision makers inside a company?",
      "Your answers narrow the shortlist. From there, check ad cost, competition, profit margin and whether your team can handle incoming enquiries properly.",
    ],
    comparisonTable: [
      {
        platform: "Google Search",
        bestFor: "Buyers actively searching for a specific product or service right now.",
        commercialCheck:
          "Check real search terms, click costs, margins and whether your landing page answers immediate buyer questions.",
      },
      {
        platform: "Meta (Facebook & Instagram)",
        bestFor: "Showing how a product or service fits everyday life before buyers search.",
        commercialCheck:
          "Check creative clarity, offer strength, lead qualification questions and WhatsApp or phone follow up speed.",
      },
      {
        platform: "LinkedIn",
        bestFor: "Reaching specific job titles or companies for higher value B2B services.",
        commercialCheck:
          "Check whether contract value justifies higher lead costs and whether your profile and content establish trust.",
      },
    ],
    sections: [
      {
        heading: "Google Search: when customers are already looking",
        paragraphs: [
          "Someone searching on Google for a specific product or local service often has an immediate need. Search advertising lets your business appear at the exact moment they compare options.",
          "Google Search is a practical starting point when buyers already know what to type, your service area or delivery coverage is clear and your website gives them confidence to buy or enquire.",
          "Before investing, check actual search queries, local competition, likely cost per click and your margin per sale. Search traffic is not automatically profitable. Broad keywords can pull in job seekers, researchers or people outside your coverage area.",
          "This focuses on Google Search advertising. Other Google formats such as Display or YouTube behave closer to interruption media and serve different roles.",
        ],
        relatedLink: {
          label: "See how SupplementShop captures high intent buyers with Google Search Ads",
          href: "/stories/#supplementshop",
        },
      },
      {
        heading: "Facebook and Instagram: when showing the offer helps",
        paragraphs: [
          "Meta helps introduce your business to people who are not actively searching at that moment. A product demonstration, clear customer story or practical explanation makes the value easy to understand.",
          "A food brand may show cooking ideas and ingredient purity. A home improvement business may explain how installations work. A professional service may highlight a problem an owner has quietly put up with for months.",
          "The trade off is that attention rarely converts into an instant sale on its own. You need believable creative, qualifying questions and a dependable way to track enquiry quality rather than just click volume.",
        ],
        relatedLink: {
          label: "See how KeepUp Elevators pairs Meta Ads with pre qualifying lead forms",
          href: "/stories/#keepup-elevators",
        },
      },
      {
        heading: "LinkedIn: when the professional buying context matters",
        paragraphs: [
          "LinkedIn becomes relevant when you need to reach defined roles, industries or company sizes and back your outreach with clear commercial credibility.",
          "Selling B2B does not automatically make LinkedIn Ads your best first spend. Many B2B buyers still begin on Google, through referrals or via existing supplier networks. Your contract value and sales cycle must justify the higher cost of reaching decision makers on LinkedIn.",
          "Separate paid LinkedIn advertising from founder content and consistent company page presence. Paid campaigns require testing budgets, while credible profile positioning strengthens trust for every prospect who looks you up before a meeting.",
        ],
        relatedLink: {
          label: "See how CEO Global built corporate authority on LinkedIn and social channels",
          href: "/stories/#ceo-global",
        },
      },
      {
        heading: "Compare the complete cost of winning a customer",
        paragraphs: [
          "A cheap lead is poor value if almost none of those enquiries convert into paying work. A higher cost enquiry can be very profitable if the buyer is qualified and stays with you long term.",
          "Look at the full picture: media spend, creative production, landing page updates and the staff time spent replying to leads. If your existing enquiries are relevant but rarely close, fix that conversion gap before paying for another channel.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Before You Split Your Budget",
      heading: "How to choose your first channel with evidence",
      intro:
        "Before committing money across multiple platforms, review these four points:",
      items: [
        "Describe your ideal next customer and the exact problem pushing them to act.",
        "Ask your last five to ten customers how they found you and what they checked before buying.",
        "Estimate what one new customer is worth in gross profit so you know what acquisition cost makes sense.",
        "Choose one primary channel for a bounded test with a clear budget limit and defined sales measure.",
      ],
      outro:
        "Add a second channel only when the first has a clear job and your team can follow up on the extra enquiries consistently.",
    },
    proofLinks: [
      {
        clientName: "SupplementShop",
        context: "Capturing high intent product searches with Google Search Ads.",
        href: "/stories/#supplementshop",
      },
      {
        clientName: "CEO Global",
        context:
          "Strengthening LinkedIn and social presence to build corporate advisory trust.",
        href: "/stories/#ceo-global",
      },
    ],
    closing: {
      heading: "Need clarity on where your budget should go first?",
      body: "Tell me what you sell, who normally buys from you and what you have already tried. We will map out the right starting channel and what needs to be ready before you spend.",
      ctaLabel: "Talk through your marketing options",
    },
    relatedLinks: [
      {
        label: "Google Growth Solution",
        description:
          "Google Search Ads, SEO and conversion tracking for buyers actively looking.",
        href: "/solutions/google-growth/",
      },
      {
        label: "Meta Growth Solution",
        description:
          "Facebook and Instagram campaigns designed to build trust and drive enquiries.",
        href: "/solutions/meta-growth/",
      },
      {
        label: "LinkedIn B2B Solution",
        description:
          "Credibility and targeted lead generation for B2B and professional services.",
        href: "/solutions/linkedin-b2b/",
      },
    ],
  },
  {
    slug: "why-website-and-whatsapp-inquiries-stop-replying",
    category: "Turning enquiries into sales",
    title: "Why do customers stop replying after an enquiry?",
    seoTitle: "Why Customers Stop Replying After Enquiries | CEO Edge",
    description:
      "Customers going quiet after asking for a price? Review five points in your website, WhatsApp or email enquiry process before changing your ads.",
    cardDescription:
      "A quiet inbox does not tell you why a conversation stopped. Review response speed, pricing context, trust and next steps to spot where interest fades.",
    cardCta: "Check your enquiry process",
    readTime: "4 min read",
    updatedAt: "2026-12-16",
    intro: [
      "Someone messages about your service or asks for a quote. You reply, and then the conversation goes completely quiet.",
      "It is easy to assume they were just window shopping. Sometimes the enquiry truly was not a fit. Other times the buyer was comparing quotes, waiting for internal approval or simply not ready that week.",
      "When conversations stall at the exact same point week after week, your enquiry process deserves a closer inspection. Start with these five checks.",
    ],
    sections: [
      {
        heading: "1. Did your first reply arrive when the buyer expected it?",
        paragraphs: [
          "An unanswered enquiry leaves a prospective buyer wondering if anyone is actively monitoring the inbox. If your team cannot send a full quote immediately, send a brief acknowledgement with a realistic timeframe.",
          "Only promise response times you can consistently keep. An automated greeting promising an instant reply backfires if nobody follows up for a full day. Make sure someone clearly owns website forms, WhatsApp messages and emails even when key staff are busy.",
        ],
      },
      {
        heading: "2. Did you answer the question they actually asked?",
        paragraphs: [
          "A buyer asking about availability or delivery times should not have to read a ten page company profile before getting a direct answer.",
          "Answer their immediate question first, then ask for the details you need to give an accurate quote. Suppose a wholesale supplier needs order quantity and delivery location to price a shipment. Asking those two clear questions moves the sale forward far faster than dropping a generic brochure.",
        ],
        relatedLink: {
          label: "See how KeepUp Elevators gathers key details before the first quote call",
          href: "/stories/#keepup-elevators",
        },
      },
      {
        heading: "3. Could they understand the price and what it includes?",
        paragraphs: [
          "A bare price with no context is almost impossible for a customer to evaluate fairly. Explain what is included, any important exclusions, delivery or installation timelines and what factors affect the final figure.",
          "Where pricing is standard, share clear pricing or realistic starting ranges early so unsuitable enquiries filter themselves out. Where pricing is genuinely custom, briefly explain why and list the two or three facts you need to calculate it accurately.",
        ],
      },
      {
        heading: "4. Did they have enough proof to feel comfortable proceeding?",
        paragraphs: [
          "Even when a buyer understands your price, they may still hesitate over whether to trust your business with their money.",
          "Place relevant proof right inside the buying conversation: a comparable completed project, clear service steps, genuine customer feedback or straightforward product specifications.",
          "For B2B orders, remember that the person messaging you may need to convince a manager or purchasing team. Sending one clean, forwardable quotation with unit economics, minimum quantities and delivery terms makes internal approval much easier.",
        ],
        relatedLink: {
          label: "See how Senodha Foods uses forwardable quotations to win B2B approval",
          href: "/stories/#senodha-foods",
        },
      },
      {
        heading: "5. Was the next step clear and easy to take?",
        paragraphs: [
          "Ending a quote with let us know puts all the effort back on a busy buyer. Offer one straightforward next action: confirm the pack size, pick a slot for a site visit, share delivery details or review the written scope.",
          "When following up, reference their original request and offer practical help rather than sending a generic reminder. Respect anyone who opts out or says no. Thoughtful follow up reopens stalled conversations with genuine buyers, even though it cannot force a sale when the fit is wrong.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Enquiry Audit",
      heading: "Review the pattern before changing your ads",
      intro:
        "Take a recent batch of twenty enquiries across WhatsApp, website forms and calls, and record these five details:",
      items: [
        "What the person wanted and whether they matched your service and coverage area.",
        "How long it took for them to receive the first genuinely useful reply.",
        "What information you sent after their opening question.",
        "Whether your reply ended with one clear next step.",
        "The latest known status: unsuitable, awaiting decision, lost, booked or purchased.",
      ],
      outro:
        "Avoid guessing why someone went quiet. Mark unknown outcomes as unknown, and where polite, ask whether there was any detail missing from your quote. Fixing the recurring drop off point often delivers faster returns than changing your ad targeting.",
    },
    proofLinks: [
      {
        clientName: "Senodha Foods",
        context:
          "Structuring wholesale quotes with unit economics, MOQs and delivery terms so purchasing teams can approve faster.",
        href: "/stories/#senodha-foods",
      },
      {
        clientName: "KeepUp Elevators",
        context:
          "Replacing vague early price discussions with structured qualifying questions and clear consultation steps.",
        href: "/stories/#keepup-elevators",
      },
    ],
    closing: {
      heading: "Want a second pair of eyes on your enquiry journey?",
      body: "Tell me where your enquiries come from and the exact point where buyers go quiet. We will look at your message, quote structure and follow up process to find what is causing the drop off.",
      ctaLabel: "Discuss your enquiry process",
    },
    relatedLinks: [
      {
        label: "Customer Journey Strategy",
        description:
          "Find where trust breaks down between your first ad click, website visit and final sale.",
        href: "/solutions/customer-journey-strategy/",
      },
      {
        label: "Google, Meta or LinkedIn: where should you start?",
        description:
          "Check whether your traffic source matches how your best customers actually buy.",
        href: "/guides/google-vs-meta-vs-linkedin/",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function getAllGuideSlugs(): string[] {
  return GUIDES.map((guide) => guide.slug);
}
