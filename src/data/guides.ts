export interface GuideSection {
  heading: string;
  paragraphs: string[];
  relatedLink?: {
    label: string;
    href: string;
  };
}

export interface GuideTableBlock {
  eyebrow: string;
  heading: string;
  columns: [string, string, string];
  rows: {
    col1: string;
    col2: string;
    col3: string;
  }[];
}

export interface GuideContrastBlock {
  eyebrow: string;
  heading: string;
  typicalTitle: string;
  typicalPoints: string[];
  strategyTitle: string;
  strategyPoints: string[];
}

export interface GuideProofLink {
  clientName: string;
  context: string;
  href: string;
}

export interface Guide {
  slug: string;
  stage: "foundational" | "practical";
  stageLabel: string;
  category: string;
  title: string;
  seoTitle: string;
  description: string;
  cardDescription: string;
  cardCta: string;
  includesLabel: string;
  readTime: string;
  updatedAt: string;
  intro: string[];
  tableBlock?: GuideTableBlock;
  contrastBlock?: GuideContrastBlock;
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
    slug: "which-customers-should-your-marketing-focus-on",
    stage: "foundational",
    stageLabel: "Foundational Guide 01",
    category: "Understand your customers",
    title: "Which customers should your marketing focus on?",
    seoTitle: "How to Choose Your Target Customers | CEO Edge Marketing",
    description:
      "Evaluate which customer situations deserve your marketing budget using real problems, buying triggers, profit margins and delivery capacity.",
    cardDescription:
      "Look beyond basic age or location filters. Evaluate which buyers bring healthy margins, realistic delivery effort and clear reasons to choose your business.",
    cardCta: "Read the customer guide",
    includesLabel: "Includes: 3-Buyer Comparison & Customer Focus Worksheet",
    readTime: "5 min read",
    updatedAt: "2026-12-16",
    intro: [
      "When a business tries to speak to everyone, its marketing ends up sounding generic to the buyers who matter most. Choosing who to focus on is rarely about guessing an age bracket or picking a city on an ad platform.",
      "Strong customer selection starts with commercial reality: which problems you solve best, what triggers a buyer to look for help, how profitable the work is after delivery costs, and whether your team can serve that customer consistently well.",
    ],
    tableBlock: {
      eyebrow: "Worked Comparison",
      heading: "Evaluating three common customer situations",
      columns: ["Customer Situation", "What to Check First", "Commercial Reality"],
      rows: [
        {
          col1: "One-off buyer chasing the lowest price",
          col2: "Delivery effort, quote time and margin after discounts.",
          col3: "Often consumes heavy sales time with little repeat value unless your product is built for fast self-serve volume.",
        },
        {
          col1: "Repeat buyer with predictable needs",
          col2: "Order frequency, retention drivers and fulfilment reliability.",
          col3: "Usually offers healthier lifetime value and lower ongoing acquisition cost once trust is established.",
        },
        {
          col1: "Larger organisation seeking a supplier",
          col2: "Approval steps, payment terms, capacity and internal decision makers.",
          col3: "Higher contract value, but only suitable if your cash flow and operations can handle longer sales cycles and formal onboarding.",
        },
      ],
    },
    sections: [
      {
        heading: "Start with the buying trigger, not just demographics",
        paragraphs: [
          "Two people of the exact same age living in the same neighbourhood can have completely different reasons to buy. What separates an active buyer from a casual browser is the event that made the problem urgent.",
          "A homeowner rarely researches lifts out of curiosity; they start looking when a parent struggles with stairs or while designing a multi-storey home. A business owner rarely shops for outsourced bookkeeping on a quiet afternoon; they start looking after spending another late evening sorting receipts before a tax deadline.",
          "When your ads and website describe that exact trigger clearly, the right buyer immediately recognises themselves.",
        ],
        relatedLink: {
          label: "See how CEO Global positioned around bookkeeping clarity and trust",
          href: "/stories/#ceo-global",
        },
      },
      {
        heading: "Check profit margin and delivery effort honestly",
        paragraphs: [
          "A bigger customer is not automatically a better customer. If a large account demands constant custom revisions, extended credit terms or tight margins that strain your team, winning more of them can actually slow your business down.",
          "Review your last ten to twenty completed jobs or orders. Notice which customers paid on time, valued your advice, referred others and left healthy profit after all staff hours and delivery costs were counted.",
        ],
      },
      {
        heading: "Map who influences and approves the decision",
        paragraphs: [
          "In household purchases, a family member may research options while another approves the budget. In B2B sales, the person who samples your product or clicks your ad often has to justify the order to finance or purchasing.",
          "Understanding every person involved helps you prepare the exact proof, specifications or pricing breakdown required before asking for a sale.",
        ],
        relatedLink: {
          label: "See how Senodha Foods equips hotel buyers for internal approval",
          href: "/stories/#senodha-foods",
        },
      },
      {
        heading: "Look closely at what customers compare you against",
        paragraphs: [
          "Your real competitors are not always similar agencies or shops. Sometimes a customer is comparing your service against doing the task themselves, buying a cheaper mass-produced alternative, or delaying the decision altogether.",
          "Once you know the alternative in their mind, your positioning becomes much simpler: explain clearly why your approach is worth choosing over that specific option.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Practical Exercise",
      heading: "Define your priority customer in five steps",
      intro:
        "Before setting up your next campaign or rewriting your website, answer these five questions using real customer history rather than guesses:",
      items: [
        "Which recent customer was the most rewarding and profitable to serve from start to finish?",
        "What specific event or frustration pushed them to start looking for a solution?",
        "What alternative were they considering before choosing you?",
        "What proof or information gave them confidence to move forward?",
        "Can your team comfortably handle more customers like this next month?",
      ],
      outro:
        "You can also fill out the interactive Customer Focus Worksheet on the Guides & Tools page and save a clean PDF copy for your team.",
    },
    proofLinks: [
      {
        clientName: "Aparakka Products",
        context:
          "Standing out to households who value genuine homemade purity instead of competing solely on shelf price.",
        href: "/stories/#aparakka-products",
      },
      {
        clientName: "Senodha Foods",
        context:
          "Focusing B2B positioning on hospitality teams and the commercial specs their purchasing managers need.",
        href: "/stories/#senodha-foods",
      },
    ],
    closing: {
      heading: "Want to sharpen who your marketing targets first?",
      body: "Tell me who currently buys from you and which type of work you want more of. We will identify the highest value customer segment to focus your budget on.",
      ctaLabel: "Talk to Tishan",
    },
    relatedLinks: [
      {
        label: "How to plan content around what customers need to know",
        description:
          "Turn real customer questions into a practical weekly content plan.",
        href: "/guides/how-to-plan-content-around-customer-questions/",
      },
      {
        label: "Customer Journey Strategy",
        description:
          "Align your positioning, website and follow up around your best fit buyers.",
        href: "/solutions/customer-journey-strategy/",
      },
    ],
  },
  {
    slug: "how-to-plan-content-around-customer-questions",
    stage: "foundational",
    stageLabel: "Foundational Guide 02",
    category: "Plan your content",
    title: "How to plan content around what customers need to know",
    seoTitle: "How to Plan Marketing Content That Brings Enquiries | CEO Edge",
    description:
      "Stop guessing what to post every week. Connect real buyer questions to clear explanations, visual formats and practical next steps.",
    cardDescription:
      "Move past random posting schedules. Connect everyday customer questions to useful explanations, simple formats and clear next steps that support sales.",
    cardCta: "Read the content guide",
    includesLabel: "Includes: Question-to-Content Board & Content Planner Tool",
    readTime: "5 min read",
    updatedAt: "2026-12-16",
    intro: [
      "Most business owners struggle with content because they sit down on Monday morning and ask: what should we post this week? That question usually produces festival greetings, generic product photos and posts that bring polite likes without enquiries.",
      "A stronger approach treats content as part of your sales conversation. Every post, video or page should answer a real question a buyer asks before feeling ready to contact you.",
    ],
    tableBlock: {
      eyebrow: "Question to Content Board",
      heading: "Turning four common buyer questions into purposeful content",
      columns: ["Customer Question", "Content Angle", "Best Format & Next Step"],
      rows: [
        {
          col1: "Is this right for my home or business?",
          col2: "Explain clearly who your product helps and when it is not a fit.",
          col3: "Short carousel or checklist leading to a quick suitability enquiry.",
        },
        {
          col1: "Why does the price vary so much?",
          col2: "Break down the exact factors that change scope, materials or cost.",
          col3: "Simple side-by-side visual guide leading to a structured quote request.",
        },
        {
          col1: "What happens after I message you?",
          col2: "Walk through your assessment, delivery or first-month process step by step.",
          col3: "60-second walkthrough video or step graphic removing consultation anxiety.",
        },
        {
          col1: "Why should I trust your quality?",
          col2: "Show real preparation standards, authentic ingredients or approved client work.",
          col3: "Behind-the-scenes story or case summary linked to product ordering.",
        },
      ],
    },
    sections: [
      {
        heading: "Follow a simple four-step chain for every piece of content",
        paragraphs: [
          "Instead of chasing trends, plan each topic around four connected steps: the customer question, your practical explanation, the clearest visual format, and one sensible next step.",
          "When you start from a real question heard on WhatsApp, phone calls or sales meetings, you never run out of relevant topics. Better yet, your sales team can reuse those exact posts and guides whenever a new prospect asks the same question.",
        ],
        relatedLink: {
          label: "See how Aparakka Products turned authentic product quality into everyday storytelling",
          href: "/stories/#aparakka-products",
        },
      },
      {
        heading: "Balance your weekly mix so you educate and sell naturally",
        paragraphs: [
          "If every post asks people to buy now, your page feels pushy. If every post only gives general tips, people enjoy the content without knowing how to hire you.",
          "A balanced monthly plan covers four angles: buyer problems and practical education, proof of real work and standards, honest answers to pricing or process objections, and clear invitations showing how to order or book.",
        ],
      },
      {
        heading: "Match your plan to real capacity and distribution",
        paragraphs: [
          "Publishing daily is unnecessary if quality drops after two weeks. Two thoughtful, helpful pieces per week that answer real objections outperform seven rushed posts every time.",
          "Decide in advance who will draft the content, where it will live (your website, LinkedIn, Instagram, Facebook or WhatsApp broadcast), and how you will check whether it is actually supporting enquiries rather than just collecting impressions.",
        ],
        relatedLink: {
          label: "See how CEO Global built consistent LinkedIn and social credibility",
          href: "/stories/#ceo-global",
        },
      },
    ],
    checklist: {
      eyebrow: "30-Minute Planning Routine",
      heading: "Build your next month of purposeful topics",
      intro:
        "Set aside thirty minutes with your sales or customer service notes and complete these four steps:",
      items: [
        "List the top eight questions customers asked before buying or booking over the last 30 days.",
        "Pick four questions that cover suitability, pricing factors, process clarity and quality proof.",
        "Assign one simple format to each topic (a short phone video, a 4-slide graphic, a written post or a website guide).",
        "End every piece with one clear next step that matches the reader's stage, without forcing a hard sell.",
      ],
      outro:
        "Use the interactive Content Planning Worksheet on the Guides & Tools page to map your first four topics and save the plan as a PDF.",
    },
    proofLinks: [
      {
        clientName: "Aparakka Products",
        context:
          "Using everyday cooking storytelling to prove genuine homemade purity and drive direct orders.",
        href: "/stories/#aparakka-products",
      },
      {
        clientName: "CEO Global",
        context:
          "Sharing clear advisory insights across LinkedIn and social channels to earn trust before consultations.",
        href: "/stories/#ceo-global",
      },
    ],
    closing: {
      heading: "Want a content plan tied directly to real enquiries?",
      body: "Share what your customers ask most often and where you currently publish. We will structure a manageable content approach built around winning qualified business.",
      ctaLabel: "Discuss your content strategy",
    },
    relatedLinks: [
      {
        label: "Which customers should your marketing focus on?",
        description:
          "Confirm your highest value buyer before creating your content calendar.",
        href: "/guides/which-customers-should-your-marketing-focus-on/",
      },
      {
        label: "Boosting Facebook posts but not getting sales?",
        description:
          "Learn how to promote your best content so it reaches real buyers.",
        href: "/guides/why-boosting-facebook-posts-rarely-brings-sales/",
      },
    ],
  },
  {
    slug: "why-boosting-facebook-posts-rarely-brings-sales",
    stage: "practical",
    stageLabel: "Practical Guide 03",
    category: "Advertising decisions",
    title: "Boosting Facebook posts but not getting sales?",
    seoTitle: "Facebook Boosts Not Bringing Sales? | CEO Edge Marketing",
    description:
      "Getting likes and messages but few sales from boosted Facebook posts? Check your goal, offer, enquiries and follow up before spending more.",
    cardDescription:
      "Likes and messages can look encouraging without leading to paid work. Learn what to check in your promotion, offer and follow up before spending more.",
    cardCta: "Read the guide",
    includesLabel: "Includes: Boost vs. Structured Campaign Comparison & Audit",
    readTime: "4 min read",
    updatedAt: "2026-12-16",
    intro: [
      "You pay to promote a post. More people see it, reactions arrive and a few ask for the price. When you look at confirmed orders or paid work, the result is far less clear.",
      "Before spending again, find out which stage stalled. Was the promotion reaching unsuitable people? Was the offer unclear? Or did suitable customers enquire and stop?",
      "The Boost button alone cannot answer those questions.",
    ],
    contrastBlock: {
      eyebrow: "Visual Breakdown",
      heading: "Typical boosted post vs. structured Meta campaign",
      typicalTitle: "Typical Boosted Post",
      typicalPoints: [
        "Optimised around quick reactions or broad message volume.",
        "Caption leaves out pack sizes, inclusions, coverage area or starting scope.",
        "Every enquiry arrives with zero context, leading to endless price chats.",
        "Results are judged by reach and likes rather than confirmed sales.",
      ],
      strategyTitle: "Strategy-Led Meta Setup",
      strategyPoints: [
        "Built in Meta Ads Manager around qualified leads or website purchases.",
        "Creative speaks directly to one buyer problem and proves quality upfront.",
        "Structured lead form or landing page gathers key details before the call.",
        "Tracked enquiries are matched against actual closed orders.",
      ],
    },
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
    stage: "practical",
    stageLabel: "Practical Guide 04",
    category: "Choosing where to invest",
    title: "Google, Meta or LinkedIn: where should you start?",
    seoTitle: "Google vs Meta vs LinkedIn Ads | CEO Edge Marketing",
    description:
      "Compare Google, Meta and LinkedIn advertising using customer intent, budget, deal value and follow up capacity to pick a sensible starting point.",
    cardDescription:
      "The right starting point depends on how customers find you, what you sell and what a new customer is worth. Compare the options before splitting your budget.",
    cardCta: "Compare the options",
    includesLabel: "Includes: 3-Platform Decision Matrix & Budget Check",
    readTime: "5 min read",
    updatedAt: "2026-12-16",
    intro: [
      "You do not need to run ads on every platform to grow. You need to understand how a suitable customer finds, evaluates and decides to buy what you sell.",
      "Start with the buying situation. Are customers already searching for your solution? Do they need to see the offer before recognising its value? Or does the purchase involve several decision makers inside a company?",
      "Your answers narrow the shortlist. From there, check ad cost, competition, profit margin and whether your team can handle incoming enquiries properly.",
    ],
    tableBlock: {
      eyebrow: "Quick Comparison",
      heading: "Matching each platform to the buying situation",
      columns: ["Platform", "Best Buying Situation", "Key Commercial Check"],
      rows: [
        {
          col1: "Google Search",
          col2: "Buyers actively searching for a specific product or service right now.",
          col3: "Check real search terms, click costs, margins and whether your landing page answers immediate buyer questions.",
        },
        {
          col1: "Meta (Facebook & Instagram)",
          col2: "Showing how a product or service fits everyday life before buyers search.",
          col3: "Check creative clarity, offer strength, lead qualification questions and WhatsApp or phone follow up speed.",
        },
        {
          col1: "LinkedIn",
          col2: "Reaching specific job titles or companies for higher value B2B services.",
          col3: "Check whether contract value justifies higher lead costs and whether your profile and content establish trust.",
        },
      ],
    },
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
    stage: "practical",
    stageLabel: "Practical Guide 05",
    category: "Turning enquiries into sales",
    title: "Why do customers stop replying after an enquiry?",
    seoTitle: "Why Customers Stop Replying After Enquiries | CEO Edge",
    description:
      "Customers going quiet after asking for a price? Review five points in your website, WhatsApp or email enquiry process before changing your ads.",
    cardDescription:
      "A quiet inbox does not tell you why a conversation stopped. Review response speed, pricing context, trust and next steps to spot where interest fades.",
    cardCta: "Check your enquiry process",
    includesLabel: "Includes: Reply Comparison & 20-Enquiry Audit Checklist",
    readTime: "4 min read",
    updatedAt: "2026-12-16",
    intro: [
      "Someone messages about your service or asks for a quote. You reply, and then the conversation goes completely quiet.",
      "It is easy to assume they were just window shopping. Sometimes the enquiry truly was not a fit. Other times the buyer was comparing quotes, waiting for internal approval or simply not ready that week.",
      "When conversations stall at the exact same point week after week, your enquiry process deserves a closer inspection. Start with these five checks.",
    ],
    contrastBlock: {
      eyebrow: "Enquiry Breakdown",
      heading: "Why two businesses get opposite results from the same enquiry",
      typicalTitle: "Reply That Stalls",
      typicalPoints: [
        "Drops a bare price figure with no breakdown of what is included.",
        "Sends a heavy brochure before answering the customer's immediate question.",
        "Provides no delivery timeline, proof or comparable project example.",
        "Ends with 'Let us know if interested', leaving all effort on the buyer.",
      ],
      strategyTitle: "Reply That Builds Confidence",
      strategyPoints: [
        "Answers the immediate question first, then requests one or two scoping details.",
        "Explains what is included, key timelines and terms in plain language.",
        "Shares one relevant example or forwardable summary sheet for decision makers.",
        "Offers one simple next step, such as choosing a visit slot or confirming quantity.",
      ],
    },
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

// Export alias so sitemap.ts or existing imports continue working smoothly
export const GUIDES_LIST = GUIDES;

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function getAllGuideSlugs(): string[] {
  return GUIDES.map((guide) => guide.slug);
}
