export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionAreaReviewed {
  number: string;
  area: string;
  whatWeInvestigate: string;
  typicalOutput: string;
}

export interface SolutionPlanPhase {
  timeframe: string;
  title: string;
  description: string;
}

export interface SolutionProofLink {
  clientName: string;
  summary: string;
  href: string;
}

export interface SolutionGuideLink {
  title: string;
  description: string;
  href: string;
}

export interface SolutionMeasure {
  title: string;
  description: string;
}

export interface SolutionEngagementStep {
  step: string;
  title: string;
  description: string;
}

export interface SolutionPageData {
  slug: string;
  navLabel: string;
  shortTagline: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  primaryCtaLabel?: string;
  whoItHelps: string[];
  notReadyYet?: string[];
  areasReviewedIntro?: string;
  areasReviewed?: SolutionAreaReviewed[];
  sessionOffer?: {
    eyebrow: string;
    title: string;
    durationLabel: string;
    intro: string;
    deliverableHeading: string;
    deliverablePoints: string[];
    scopeNote: string;
  };
  samplePlan?: {
    eyebrow: string;
    heading: string;
    disclaimer: string;
    phases: SolutionPlanPhase[];
  };
  evidenceLinks?: SolutionProofLink[];
  guideLinks?: SolutionGuideLink[];
  commercialMeasuresIntro?: string;
  commercialMeasures?: SolutionMeasure[];
  engagementSteps?: SolutionEngagementStep[];
  howWeDoIt: {
    title: string;
    description: string;
  }[];
  honestNote: string;
  faqs: SolutionFaq[];
}

export const SOLUTIONS_LIST: SolutionPageData[] = [
  {
    slug: "customer-journey-strategy",
    navLabel: "Marketing Strategy",
    shortTagline: "Clarify your customer focus, message and 90-day priorities",
    seoTitle: "Marketing Strategy & Customer Journey | CEO Edge Marketing",
    seoDescription:
      "Understand your customers, clarify your offer and messaging, and agree what deserves attention first with a focused Marketing Strategy and Customer Journey review.",
    eyebrow: "Marketing Strategy & Customer Journey",
    headline:
      "Understand your customers. Decide what to say. Know what to do next.",
    intro:
      "When clicks, views, or enquiries are not turning into steady sales, the cause is not always the ad platform. Gaps in customer focus, offer clarity, website messaging, or quote follow up can quietly hold results back. Before committing more budget, we diagnose where your customer journey is stalling and agree what deserves attention first.",
    primaryCtaLabel: "Request a Free 15-Minute Intro Chat",
    whoItHelps: [
      "Businesses getting clicks, reach, or enquiries that rarely convert into confirmed sales",
      "Owners unsure whether to focus on Google, Meta, LinkedIn, or content first",
      "Growing teams wanting one practical 90-day priority plan before scaling ad spend",
    ],
    notReadyYet: [
      "You only want someone to post daily graphics or boost posts without reviewing your offer",
      "You are not ready to review how incoming enquiries are currently quoted and followed up",
      "You want an immediate ad launch before clarifying who your best customers are",
    ],
    areasReviewedIntro:
      "Depending on what your business needs most right now, we examine the relevant areas below rather than forcing a rigid checklist:",
    areasReviewed: [
      {
        number: "01",
        area: "Customer focus",
        whatWeInvestigate:
          "Which customer situations bring a genuine need, healthy margins, and manageable delivery effort.",
        typicalOutput:
          "A prioritised customer focus profile grounded in your available sales history.",
      },
      {
        number: "02",
        area: "Positioning and offer",
        whatWeInvestigate:
          "Why your ideal buyer should choose your business over cheaper or familiar alternatives.",
        typicalOutput:
          "Clear messaging adjustments and offer recommendations written in buyer language.",
      },
      {
        number: "03",
        area: "Customer journey",
        whatWeInvestigate:
          "What happens between discovering your business, visiting your page, asking for a price, and buying.",
        typicalOutput:
          "A practical journey gap review highlighting where buyer confidence drops off.",
      },
      {
        number: "04",
        area: "Content direction",
        whatWeInvestigate:
          "What customers need to understand before they feel ready to enquire or approve a quote.",
        typicalOutput:
          "Priority content themes and topic direction (ongoing writing, video production, and design are scoped separately).",
      },
      {
        number: "05",
        area: "Channel and budget decisions",
        whatWeInvestigate:
          "Where you can realistically reach your target buyers within your available budget and team capacity.",
        typicalOutput:
          "A sequenced action plan outlining which channel to test first and what must be ready beforehand.",
      },
      {
        number: "06",
        area: "Measurement plan",
        whatWeInvestigate:
          "How you can judge whether marketing changes are improving enquiry quality and sales.",
        typicalOutput:
          "Proposed commercial indicators and a review routine (hands-on GA4 or GTM installation is scoped separately if needed).",
      },
    ],
    sessionOffer: {
      eyebrow: "Paid Starting Option",
      title: "Customer Journey Strategy Session",
      durationLabel: "60 to 75 minute working session + written plan",
      intro:
        "A paid, focused working session with Tishan to review your business, identify the most important marketing constraint, and agree what deserves attention first. Using the information available, we examine the relevant parts of your customer focus, offer, messaging, enquiry journey, and channel choices.",
      deliverableHeading: "You receive a written 90-Day Priority Plan covering:",
      deliverablePoints: [
        "The main issues identified and the evidence behind them.",
        "Recommended actions listed in priority order.",
        "Responsibilities, dependencies, and any additional work required.",
        "Proposed measures for reviewing progress against your starting baseline.",
      ],
      scopeNote:
        "Preparation requirements and the delivery date for your written plan are agreed before booking. Detailed customer research, technical audits, tracking installation, creative production, and campaign management are scoped separately where required. You can implement the plan with your own team or discuss an ongoing partnership with CEO Edge.",
    },
    samplePlan: {
      eyebrow: "Inside the Written Plan",
      heading: "How a 90-Day Priority Plan is structured",
      disclaimer:
        "Illustrative example: your actual priorities will depend on the diagnosis.",
      phases: [
        {
          timeframe: "Days 1 to 30",
          title: "Understand and prioritise",
          description:
            "Confirm the priority customer focus, review available enquiry evidence, and address the most important gaps in your offer, website, or reply flow.",
        },
        {
          timeframe: "Days 31 to 60",
          title: "Implement and test",
          description:
            "Roll out the agreed messaging or process improvements, or run a bounded channel test once the offer, destination, and measurement plan are ready.",
        },
        {
          timeframe: "Days 61 to 90",
          title: "Review and decide",
          description:
            "Assess enquiry quality, sales progression, and acquisition costs against your starting baseline. Continue, adjust, or stop based on the evidence.",
        },
      ],
    },
    evidenceLinks: [
      {
        clientName: "KeepUp Elevators",
        summary:
          "Paired Meta Ads and website landing pages with qualifying questions so early calls focus on educating homeowners and preparing accurate quotations.",
        href: "/stories/#keepup-elevators",
      },
      {
        clientName: "Senodha Foods",
        summary:
          "Structured wholesale quotation details around per serving economics, minimum quantities, and delivery terms to help hospitality buyers evaluate the offer clearly.",
        href: "/stories/#senodha-foods",
      },
    ],
    guideLinks: [
      {
        title: "Which customers should your marketing focus on?",
        description:
          "See how to evaluate customer fit using buying triggers, margins, and delivery effort.",
        href: "/guides/which-customers-should-your-marketing-focus-on/",
      },
      {
        title: "How to plan content around what customers need to know",
        description:
          "Connect everyday buyer questions directly to useful explanations and clear next steps.",
        href: "/guides/how-to-plan-content-around-customer-questions/",
      },
    ],
    commercialMeasuresIntro:
      "Not every marketing or content activity can be attributed directly to a single sale. Instead, we agree on practical indicators to monitor against your starting baseline:",
    commercialMeasures: [
      {
        title: "Enquiry relevance",
        description:
          "Whether a greater proportion of incoming enquiries match your target customer, service scope, and realistic budget.",
      },
      {
        title: "Enquiry progression",
        description:
          "How consistently initial messages or form submissions move forward to consultations, quotations, or confirmed orders.",
      },
      {
        title: "Disciplined spend decisions",
        description:
          "Clearer visibility into what to test, what to pause, and what operational gaps to fix before increasing marketing spend.",
      },
    ],
    engagementSteps: [
      {
        step: "Step 01",
        title: "Request a Free 15-Minute Intro Chat",
        description:
          "Share what you sell, what you have tried, and where enquiries seem to stall. We use a short conversation to check whether a strategy session is the right fit.",
      },
      {
        step: "Step 02",
        title: "Agree Scope & Prepare",
        description:
          "Before booking, we agree on what background information is helpful (such as recent enquiry examples or website links) and confirm the delivery date for your written plan.",
      },
      {
        step: "Step 03",
        title: "60 to 75 Minute Strategy Session & Written Plan",
        description:
          "We work through your priority bottlenecks directly with Tishan and deliver your written 90-Day Priority Plan.",
      },
      {
        step: "Step 04",
        title: "Execute In-House or Partner With CEO Edge",
        description:
          "Keep full ownership of your plan. Hand it to your internal team, or scope an Ongoing Growth Partnership if you want hands-on execution.",
      },
    ],
    howWeDoIt: [
      {
        title: "1. Review Your Customer & Enquiry Reality",
        description:
          "We look closely at who already buys from you, what questions they ask before deciding, and where hesitant prospects drop off.",
      },
      {
        title: "2. Sharpen Your Message & Offer",
        description:
          "We strip away confusing language so a buyer understands who the offer is for, what is included, and why your business fits their need.",
      },
      {
        title: "3. Tighten Website & WhatsApp Follow Up",
        description:
          "We review your landing pages, lead forms, and reply structure so genuine prospects get clear, helpful answers.",
      },
      {
        title: "4. Prioritise Channels & Next Steps",
        description:
          "You leave with a written 90-Day Priority Plan matched to your budget, team capacity, and commercial goals.",
      },
    ],
    honestNote:
      "When a website leaves key questions unanswered or quote follow up is inconsistent, increasing ad spend rarely solves the problem on its own. Clarifying the customer path first protects your budget.",
    faqs: [
      {
        question: "What information or involvement do you need from me?",
        answer:
          "We keep preparation practical. Before our working session, we agree on a short list of useful inputs such as your website, recent enquiry or quote examples, and basic margin context, plus 60 to 75 minutes of your time for the session itself.",
      },
      {
        question: "Do I have to commit to a monthly retainer afterwards?",
        answer:
          "No. The Customer Journey Strategy Session is a standalone paid engagement. You receive full ownership of your written 90-Day Priority Plan and can implement it with your own team or discuss ongoing support only if you want it.",
      },
      {
        question:
          "Does content direction include writing posts, designing graphics, or shooting videos?",
        answer:
          "No. During strategy we define the priority customer questions, themes, and formats that support buying decisions. Ongoing copywriting, video direction, creative production, and campaign management are scoped separately.",
      },
      {
        question: "Who actually leads the strategy work?",
        answer:
          "You work directly with Tishan Samaranayake from the initial intro chat through the working session and written priority plan, whether your business is in Sri Lanka or overseas.",
      },
    ],
  },
  {
    slug: "google-growth",
    navLabel: "Google Ads & SEO",
    shortTagline: "Show up when ready-to-buy customers actively search",
    seoTitle: "Google Ads & SEO for Growing Businesses | CEO Edge Marketing",
    seoDescription:
      "Reach buyers actively searching on Google with structured Google Search Ads and practical website SEO, with clear scope, tracking, and honest expectations.",
    eyebrow: "Google Ads & SEO",
    headline:
      "Show up at the exact moment someone is actively looking for what you sell.",
    intro:
      "Someone typing a specific product or service into Google already has an immediate need. Paid Google Search Ads and organic SEO solve two different sides of that opportunity: Search Ads let you test demand and capture enquiries quickly, while SEO builds lasting visibility over time. We scope each clearly so you know what you are paying for and how results will be judged.",
    primaryCtaLabel: "Request a Free 15-Minute Intro Chat",
    whoItHelps: [
      "Service businesses, clinics, e-commerce stores, and B2B suppliers people actively search for",
      "Owners seeing competitors appear ahead of them on Google Search and Google Maps",
      "Businesses with a clear offer and working website that want high intent calls, enquiries, or online orders",
    ],
    notReadyYet: [
      "Your product is brand new and almost nobody searches for it by name yet",
      "Your website is slow, broken on mobile, or lacks clear contact and pricing context",
      "Your margin per sale cannot support current local click costs in a crowded category",
    ],
    areasReviewedIntro:
      "Paid Search and SEO require different work, timelines, and budgets. Depending on your goals, we scope the relevant components below:",
    areasReviewed: [
      {
        number: "01",
        area: "Google Search Ads (Paid)",
        whatWeInvestigate:
          "Real buyer search terms, local competition, expected click costs, and negative keywords needed to block wasted spend.",
        typicalOutput:
          "Structured Search campaigns built around commercial buying intent rather than broad curiosity clicks.",
      },
      {
        number: "02",
        area: "Landing page readiness",
        whatWeInvestigate:
          "Whether the page visitors land on answers immediate questions about scope, trust, delivery, and next steps.",
        typicalOutput:
          "Specific landing page copy and layout recommendations before sending paid traffic (full website builds are scoped separately).",
      },
      {
        number: "03",
        area: "Conversion tracking (GA4 & GTM)",
        whatWeInvestigate:
          "Whether phone clicks, form submissions, WhatsApp taps, or e-commerce purchases are currently recorded accurately.",
        typicalOutput:
          "Verified tracking setup via Google Tag Manager and GA4 so campaign decisions rely on real actions, not guesses.",
      },
      {
        number: "04",
        area: "Website SEO foundations (Organic)",
        whatWeInvestigate:
          "Page titles, meta descriptions, heading structure, indexing health in Search Console, and service page clarity.",
        typicalOutput:
          "Practical on-page SEO fixes and priority page updates designed to strengthen organic visibility over 3 to 6+ months.",
      },
      {
        number: "05",
        area: "Google Business Profile (Local SEO)",
        whatWeInvestigate:
          "How your business appears on Google Maps for local searches, including categories, service details, and review consistency.",
        typicalOutput:
          "Cleaned up profile positioning and a practical review routine for local clinics, showrooms, and service teams.",
      },
      {
        number: "06",
        area: "Ongoing search term & spend control",
        whatWeInvestigate:
          "Which exact queries triggered your ads each week and which ones actually turned into qualified enquiries or orders.",
        typicalOutput:
          "Regular negative keyword pruning, bid adjustments, and plain-English monthly reporting.",
      },
    ],
    sessionOffer: {
      eyebrow: "Clear Scope Separation",
      title: "Google Ads vs. SEO: How Delivery Works",
      durationLabel: "Scoped individually or combined",
      intro:
        "You do not have to buy both paid ads and SEO together. Many businesses start with a focused Google Search Ads test to validate buyer demand while fixing foundational website SEO issues in parallel.",
      deliverableHeading: "What is kept clearly separated in every proposal:",
      deliverablePoints: [
        "Your Google Ads media budget is paid directly to Google from your own ad account, separate from management fees.",
        "Google Search Ads typically generate measurable traffic within days, allowing faster feedback on offer and conversion.",
        "Website SEO focuses on technical health, page structure, and helpful content, compounding steadily over 3 to 6+ months.",
        "Full website redesigns, custom development, or large content writing retainers are quoted separately if needed.",
      ],
      scopeNote:
        "Before launching paid ads, we review realistic search volume and click costs for your industry so you can confirm the budget makes commercial sense.",
    },
    samplePlan: {
      eyebrow: "Illustrative Rollout",
      heading: "How a 90-day Google Ads & SEO engagement typically progresses",
      disclaimer:
        "Illustrative example: your actual priorities will depend on the diagnosis.",
      phases: [
        {
          timeframe: "Days 1 to 30",
          title: "Audit, tracking & foundations",
          description:
            "Check search demand, configure GA4 and Google Tag Manager conversion tracking, tighten landing page clarity, and resolve priority Search Console or SEO blockers.",
        },
        {
          timeframe: "Days 31 to 60",
          title: "Controlled launch & refinement",
          description:
            "Run bounded Google Search campaigns targeting commercial queries, prune irrelevant search terms weekly, and strengthen core service or product pages for organic search.",
        },
        {
          timeframe: "Days 61 to 90",
          title: "Review against baseline & decide",
          description:
            "Compare enquiry quality, cost per qualified lead or order, and organic impressions against your starting baseline. Scale what proves profitable and cut what does not.",
        },
      ],
    },
    evidenceLinks: [
      {
        clientName: "SupplementShop",
        summary:
          "Built structured Google Search Ads, Google Tag Manager conversion tracking, and product SEO metadata to capture buyers actively searching for specific supplements.",
        href: "/stories/#supplementshop",
      },
      {
        clientName: "KeepUp Elevators",
        summary:
          "Aligned landing page information and enquiry forms so high intent visitors could submit project details for accurate quotations.",
        href: "/stories/#keepup-elevators",
      },
    ],
    guideLinks: [
      {
        title: "Google, Meta or LinkedIn: where should you start?",
        description:
          "Compare search intent, click costs, and margins before committing to Google Ads.",
        href: "/guides/google-vs-meta-vs-linkedin/",
      },
      {
        title: "Why do customers stop replying after an enquiry?",
        description:
          "Check your landing page and quote reply process so search clicks are not wasted.",
        href: "/guides/why-website-and-whatsapp-inquiries-stop-replying/",
      },
    ],
    commercialMeasuresIntro:
      "We judge Google Ads and SEO separately against your starting baseline rather than hiding behind raw impressions or generic click counts:",
    commercialMeasures: [
      {
        title: "Search query relevance",
        description:
          "Whether your ads and organic pages show up for genuine buying terms instead of job seekers, researchers, or unrelated searches.",
      },
      {
        title: "Tracked enquiries or orders",
        description:
          "Verified form submissions, calls, WhatsApp actions, or purchases measured alongside your team's feedback on enquiry quality.",
      },
      {
        title: "Cost and organic trend",
        description:
          "Cost per relevant enquiry on paid search, paired with steady growth in non-branded organic clicks in Google Search Console.",
      },
    ],
    engagementSteps: [
      {
        step: "Step 01",
        title: "Request a Free 15-Minute Intro Chat",
        description:
          "Tell me what you sell, your service areas, and whether you have run Google Ads or SEO before.",
      },
      {
        step: "Step 02",
        title: "Search Demand & Account Check",
        description:
          "We review your website, existing Google Ads or Search Console data, and realistic keyword demand before recommending a scope.",
      },
      {
        step: "Step 03",
        title: "Agree Scope & Tracking Setup",
        description:
          "Confirm whether you are starting with Google Ads, SEO, or both, plus clear budget limits and conversion tracking setup.",
      },
      {
        step: "Step 04",
        title: "Ongoing Management & Review",
        description:
          "Weekly search term hygiene, structured testing, and transparent monthly reviews tied to real business enquiries.",
      },
    ],
    howWeDoIt: [
      {
        title: "1. Focus on Commercial Buying Searches",
        description:
          "Instead of paying for broad, casual searches, we structure campaigns around the exact terms real buyers type when they are ready to compare and enquire.",
      },
      {
        title: "2. Write Clear, Relevant Ad Copy",
        description:
          "We write straightforward wording that matches what the searcher needs and explains why your business is worth contacting.",
      },
      {
        title: "3. Connect Clicks to a Helpful Page",
        description:
          "We review the page visitors land on so it answers immediate buying questions and makes calling, messaging, or submitting a form straightforward.",
      },
      {
        title: "4. Build Long-Term Search Visibility (SEO)",
        description:
          "Alongside paid search campaigns, we strengthen your Google Business Profile and website structure so more customers find you organically over time.",
      },
    ],
    honestNote:
      "Google Search works best when people already know what to type to find your product or service. If buyers do not search for your offer yet, we will say so directly and evaluate discovery channels like Meta or LinkedIn instead.",
    faqs: [
      {
        question: "How quickly can Google Ads and SEO bring enquiries?",
        answer:
          "Paid Google Search campaigns can start bringing relevant visitors within days of going live, whereas organic website ranking (SEO) typically builds steadily over three to six months or longer depending on competition.",
      },
      {
        question: "Do I pay Google directly or through CEO Edge?",
        answer:
          "You always own your Google Ads account and pay Google directly from your billing method. Management fees are billed separately so you see every rupee or dollar spent with full transparency.",
      },
      {
        question: "Why did our previous Google Ads waste money?",
        answer:
          "Common causes include overly broad keywords that trigger unrelated searches, missing negative keyword lists, broken conversion tracking, or sending clicks to a slow homepage instead of a clear service page.",
      },
      {
        question: "Does SEO guarantee first place on Google?",
        answer:
          "No ethical consultant can guarantee a number one ranking because Google controls its algorithm and competitors keep improving too. We focus on technical clarity, helpful pages, and local relevance that steadily strengthen organic visibility.",
      },
    ],
  },
  {
    slug: "meta-growth",
    navLabel: "Facebook & Instagram Advertising",
    shortTagline: "Structured Meta campaigns built for qualified enquiries",
    seoTitle: "Facebook & Instagram Advertising | CEO Edge Marketing",
    seoDescription:
      "Move beyond random boosted posts on Facebook and Instagram with structured Meta Ads, clear creative direction, lead qualification, and honest enquiry tracking.",
    eyebrow: "Facebook & Instagram Advertising",
    headline:
      "Move beyond ad-hoc boosted posts to structured campaigns built for genuine buyers.",
    intro:
      "Facebook and Instagram allow you to introduce your product or service to buyers before they ever think to search on Google. Yet running ads without clear creative angles, proper Meta Ads Manager structure, and upfront lead qualification often fills your inbox with price shoppers. We build structured Meta campaigns focused on attracting relevant enquiries and sales.",
    primaryCtaLabel: "Request a Free 15-Minute Intro Chat",
    whoItHelps: [
      "Consumer brands, food products, home improvement, education, and local service businesses",
      "Owners stuck receiving 'price?' comments and inbox chats that go silent after the first reply",
      "Businesses introducing an offer that buyers need to see and trust visually before enquiring",
    ],
    notReadyYet: [
      "Nobody on your team can reply reliably to incoming WhatsApp messages, lead forms, or calls",
      "Your offer, pricing range, or delivery coverage is still unclear to first-time buyers",
      "You expect paid ads alone to fix a weak product presentation without testing new creative angles",
    ],
    areasReviewedIntro:
      "Effective Facebook and Instagram advertising depends on four connected pieces working together: creative, campaign structure, qualification, and follow up.",
    areasReviewed: [
      {
        number: "01",
        area: "Offer & audience positioning",
        whatWeInvestigate:
          "Which buyer problem, product strength, or everyday use case makes someone stop scrolling and pay attention.",
        typicalOutput:
          "Clear campaign angles tailored to distinct buyer situations rather than one generic promotional post.",
      },
      {
        number: "02",
        area: "Creative direction & briefs",
        whatWeInvestigate:
          "What visuals, short phone videos, or product demonstrations will prove quality and answer early doubts.",
        typicalOutput:
          "Practical ad copy and creative briefs (full graphic production or video editing can be scoped separately if required).",
      },
      {
        number: "03",
        area: "Meta Ads Manager setup",
        whatWeInvestigate:
          "Whether past promotions used engagement boosts instead of lead, sales, or qualified traffic objectives.",
        typicalOutput:
          "Structured Ads Manager campaigns with clean audience testing, Pixel or Conversions API checks, and budget controls.",
      },
      {
        number: "04",
        area: "Lead qualification & destination",
        whatWeInvestigate:
          "Whether clicks go to a confusing page or an unfiltered WhatsApp chat with zero buyer context.",
        typicalOutput:
          "Structured Meta lead forms, clearer landing page alignment, or guided WhatsApp opening prompts that filter casual browsers.",
      },
      {
        number: "05",
        area: "Follow-up & reply coordination",
        whatWeInvestigate:
          "How quickly your team replies and whether quotes provide enough context for buyers to act.",
        typicalOutput:
          "Clear handover rules: your team owns timely human replies and sales closing, supported by agreed reply templates.",
      },
      {
        number: "06",
        area: "Enquiry quality review",
        whatWeInvestigate:
          "Which ad creatives bring genuine customers versus cheap clicks that never convert.",
        typicalOutput:
          "Regular creative refreshes and budget shifts guided by your team's real feedback on closed sales.",
      },
    ],
    sessionOffer: {
      eyebrow: "Roles & Responsibilities",
      title: "What CEO Edge Manages vs. What Your Team Contributes",
      durationLabel: "Ongoing campaign management",
      intro:
        "Meta campaigns perform best when marketing setup and sales follow up stay closely connected. Before launching, we make responsibilities clear on both sides.",
      deliverableHeading: "Clear division of responsibilities:",
      deliverablePoints: [
        "CEO Edge handles campaign strategy, Meta Ads Manager setup, ad copy, creative direction, weekly optimisation, and reporting.",
        "Your ad spend is paid directly to Meta from your own Business Manager account, separate from management fees.",
        "Your team provides authentic product photos, short raw videos, or service context and handles live WhatsApp, phone, or inbox replies.",
        "Where ongoing graphic design or video production is needed, we scope that explicitly alongside campaign management.",
      ],
      scopeNote:
        "We start with a bounded test budget suited to your product margins so you can evaluate enquiry quality before scaling spend.",
    },
    samplePlan: {
      eyebrow: "Illustrative Rollout",
      heading: "How a 90-day Facebook & Instagram campaign typically progresses",
      disclaimer:
        "Illustrative example: your actual priorities will depend on the diagnosis.",
      phases: [
        {
          timeframe: "Days 1 to 30",
          title: "Offer, creative & tracking readiness",
          description:
            "Confirm buyer angles, prepare initial ad creatives and copy, verify Meta Pixel or lead form qualification questions, and align your WhatsApp or sales reply flow.",
        },
        {
          timeframe: "Days 31 to 60",
          title: "Structured testing & filtering",
          description:
            "Launch structured Ads Manager tests across distinct creative hooks, track which angles attract suitable buyers, and pause ads pulling off-target enquiries.",
        },
        {
          timeframe: "Days 61 to 90",
          title: "Refine creatives & scale carefully",
          description:
            "Refresh winning angles to prevent ad fatigue, review lead-to-sale progression against your baseline, and expand budget only where unit economics hold.",
        },
      ],
    },
    evidenceLinks: [
      {
        clientName: "Aparakka Products",
        summary:
          "Connected product storytelling and Meta campaigns to a smooth WhatsApp ordering flow for households seeking authentic homemade food products.",
        href: "/stories/#aparakka-products",
      },
      {
        clientName: "KeepUp Elevators",
        summary:
          "Paired Meta Ads with pre-qualifying lead form questions so early consultations started with clear building and project details.",
        href: "/stories/#keepup-elevators",
      },
    ],
    guideLinks: [
      {
        title: "Boosting Facebook posts but not getting sales?",
        description:
          "Check your promotion goal, offer clarity, and follow up before spending more on Meta.",
        href: "/guides/why-boosting-facebook-posts-rarely-brings-sales/",
      },
      {
        title: "How to plan content around what customers need to know",
        description:
          "Turn everyday buyer questions into ad creatives and posts that support real enquiries.",
        href: "/guides/how-to-plan-content-around-customer-questions/",
      },
    ],
    commercialMeasuresIntro:
      "Likes and reach rarely pay the bills. We review Meta campaigns against practical commercial indicators compared to your starting baseline:",
    commercialMeasures: [
      {
        title: "Qualified enquiry rate",
        description:
          "The share of incoming leads or WhatsApp messages that actually match your product, coverage area, and realistic price range.",
      },
      {
        title: "Cost per relevant enquiry or order",
        description:
          "What you spend to generate a genuine sales conversation or tracked website purchase, judged against your gross margin.",
      },
      {
        title: "Creative learning",
        description:
          "Clear evidence of which customer problems, proof points, and formats consistently earn buyer trust.",
      },
    ],
    engagementSteps: [
      {
        step: "Step 01",
        title: "Request a Free 15-Minute Intro Chat",
        description:
          "Share what you sell, what you have boosted or advertised previously, and how customers currently enquire.",
      },
      {
        step: "Step 02",
        title: "Account & Enquiry Review",
        description:
          "We inspect your Meta Business Manager setup, past ad angles, and current WhatsApp or website flow to spot leaks early.",
      },
      {
        step: "Step 03",
        title: "Agree Scope, Creative Plan & Test Budget",
        description:
          "Confirm deliverables, creative responsibilities, and a sensible initial test budget before any ads go live.",
      },
      {
        step: "Step 04",
        title: "Launch, Optimise & Review With Sales Feedback",
        description:
          "Manage campaigns weekly and pair platform data with your team's real sales outcomes to guide next steps.",
      },
    ],
    howWeDoIt: [
      {
        title: "1. Shape Creative That Earns Attention",
        description:
          "We help define practical visuals, short videos, and customer stories that speak directly to a buyer problem and prove genuine quality.",
      },
      {
        title: "2. Run Structured Campaigns in Ads Manager",
        description:
          "We configure campaigns around defined lead, website, or sales objectives with clean testing rather than relying on broad engagement boosts.",
      },
      {
        title: "3. Pre-Qualify Before the Inbox",
        description:
          "Clear expectations, helpful scope context, and structured lead questions help filter out casual browsers and bring better conversations into your WhatsApp or sales pipeline.",
      },
      {
        title: "4. Follow Up With Interested Visitors",
        description:
          "Buyers often need several touchpoints before deciding. We show relevant proof and clear reminders to people who have already engaged with your business.",
      },
    ],
    honestNote:
      "Meta advertising cannot fix an unclear offer or slow inbox replies on its own. Strong creative clarity and a reliable follow up process matter just as much as the campaign setup.",
    faqs: [
      {
        question: "Who replies to WhatsApp messages and lead forms from the ads?",
        answer:
          "Your team handles live customer replies, quotes, and order closing because you know your stock, pricing, and delivery schedules best. We help structure the opening questions and reply flow so your team receives cleaner enquiries.",
      },
      {
        question: "Do we need expensive studio video shoots for Meta Ads?",
        answer:
          "Not necessarily. Clear, well-lit phone videos, authentic product demonstrations, and real customer proof often earn more trust than overly polished studio ads.",
      },
      {
        question: "When should we use Ads Manager instead of the Boost button?",
        answer:
          "Boosting can serve simple visibility goals for an existing audience, but Meta Ads Manager is far better suited when you need structured lead forms, conversion tracking, multiple creative tests, and tighter control over enquiry quality.",
      },
      {
        question: "How much should a business budget to test Meta properly?",
        answer:
          "Starting test budgets depend on your product margin, sales cycle, and target location. We agree on a bounded test budget first and review enquiry quality before scaling.",
      },
    ],
  },
  {
    slug: "linkedin-b2b",
    navLabel: "LinkedIn & B2B Marketing",
    shortTagline: "Build credibility and reach corporate decision makers",
    seoTitle: "LinkedIn & B2B Marketing | CEO Edge Marketing",
    seoDescription:
      "Build corporate credibility and reach B2B decision makers on LinkedIn through profile positioning, founder content, respectful outreach, and selective paid ads.",
    eyebrow: "LinkedIn & B2B Marketing",
    headline:
      "Build authority with corporate buyers and overseas clients without pushy sales pitches.",
    intro:
      "In B2B services, consulting, manufacturing, and export, buyers rarely purchase on impulse. They check your founder's background, evaluate your company's credibility, and involve colleagues before approving a new supplier. LinkedIn works best when profile positioning, founder insights, respectful outreach, and paid ads are treated as distinct tools rather than one noisy sales blast.",
    primaryCtaLabel: "Request a Free 15-Minute Intro Chat",
    whoItHelps: [
      "Consultancies, B2B suppliers, exporters, tech firms, and professional service businesses",
      "Sri Lankan companies building commercial relationships with overseas clients and partners",
      "Founders who want credible business conversations rather than ignored cold pitches",
    ],
    notReadyYet: [
      "You sell low-margin consumer items better suited to Meta or Google Search",
      "No founder or senior leader is willing to lend brief input or handle live discovery calls",
      "You want automated mass spam messages sent to thousands of random LinkedIn profiles",
    ],
    areasReviewedIntro:
      "LinkedIn has four distinct levers. We clarify which ones fit your contract value and sales cycle before starting:",
    areasReviewed: [
      {
        number: "01",
        area: "Founder & company profile positioning",
        whatWeInvestigate:
          "What a corporate buyer sees in the first ten seconds when they look up your founder or company page.",
        typicalOutput:
          "Sharp headline, About positioning, featured proof links, and consistent company page messaging.",
      },
      {
        number: "02",
        area: "Founder content & authority",
        whatWeInvestigate:
          "The operational lessons, client problems, and commercial insights that prove real expertise to your buyers.",
        typicalOutput:
          "A sustainable publishing plan and drafted posts based on brief monthly input from the founder or senior team.",
      },
      {
        number: "03",
        area: "Target account & decision-maker mapping",
        whatWeInvestigate:
          "Which exact industries, company sizes, and job titles actually influence or approve your service.",
        typicalOutput:
          "A focused prospect list segmented by role and commercial relevance rather than broad guesswork.",
      },
      {
        number: "04",
        area: "Respectful personal outreach",
        whatWeInvestigate:
          "How to start relevant, human conversations without sounding like a copy-pasted sales script.",
        typicalOutput:
          "Tailored outreach messaging frameworks designed to open genuine discussions and discovery calls.",
      },
      {
        number: "05",
        area: "Selective LinkedIn Ads (When commercials fit)",
        whatWeInvestigate:
          "Whether your average contract value and sales cycle justify LinkedIn's higher cost per click.",
        typicalOutput:
          "Targeted sponsored content or lead campaigns only when unit economics support paid LinkedIn spend.",
      },
      {
        number: "06",
        area: "Forwardable B2B sales assets",
        whatWeInvestigate:
          "What a champion inside a prospect's company needs to share with their director or finance team.",
        typicalOutput:
          "Clear case summaries, service one-pagers, or landing pages that support internal buyer approval.",
      },
    ],
    sessionOffer: {
      eyebrow: "What You Deliver vs. What We Deliver",
      title: "How a B2B LinkedIn Partnership Works",
      durationLabel: "Positioning, content, outreach or selective ads",
      intro:
        "B2B buyers can spot generic agency ghostwriting immediately. Real LinkedIn authority combines our strategic structure with brief, genuine expertise from your leadership team.",
      deliverableHeading: "Clear responsibilities on both sides:",
      deliverablePoints: [
        "CEO Edge handles profile positioning, content planning, post drafting, prospect targeting, outreach frameworks, and ad setup where scoped.",
        "Your founder or senior leader contributes a short monthly voice note or call for real industry insights, approves posts, and conducts live sales meetings.",
        "Paid LinkedIn Advertising is scoped separately and only recommended when contract value justifies higher B2B media costs.",
        "Any paid ad spend is billed directly to your company card inside your own LinkedIn Campaign Manager account.",
      ],
      scopeNote:
        "Many B2B firms start by tightening profile positioning and founder content first so every future referral, meeting, or outreach message lands with stronger trust.",
    },
    samplePlan: {
      eyebrow: "Illustrative Rollout",
      heading: "How a 90-day LinkedIn & B2B engagement typically progresses",
      disclaimer:
        "Illustrative example: your actual priorities will depend on the diagnosis.",
      phases: [
        {
          timeframe: "Days 1 to 30",
          title: "Positioning & target alignment",
          description:
            "Tighten founder and company profiles, define target industries and decision-maker roles, and prepare foundational proof assets.",
        },
        {
          timeframe: "Days 31 to 60",
          title: "Consistent insights & warm conversations",
          description:
            "Publish practical B2B posts drawn from real client work and begin focused, respectful outreach to priority decision makers.",
        },
        {
          timeframe: "Days 61 to 90",
          title: "Review pipeline quality & evaluate ads",
          description:
            "Assess profile visits from target roles, reply rates, and discovery meetings booked. Decide whether to expand organic consistency or test targeted LinkedIn Ads.",
        },
      ],
    },
    evidenceLinks: [
      {
        clientName: "CEO Global",
        summary:
          "Built corporate advisory positioning across LinkedIn and social channels to strengthen visibility and credibility with business owners.",
        href: "/stories/#ceo-global",
      },
      {
        clientName: "Senodha Foods",
        summary:
          "Aligned B2B commercial communication and quotation structure to help hospitality purchasing teams evaluate supply terms clearly.",
        href: "/stories/#senodha-foods",
      },
    ],
    guideLinks: [
      {
        title: "Google, Meta or LinkedIn: where should you start?",
        description:
          "Compare LinkedIn against Google Search and Meta using contract value and B2B buying cycles.",
        href: "/guides/google-vs-meta-vs-linkedin/",
      },
      {
        title: "Which customers should your marketing focus on?",
        description:
          "Evaluate which B2B company sizes and procurement setups match your delivery capacity.",
        href: "/guides/which-customers-should-your-marketing-focus-on/",
      },
    ],
    commercialMeasuresIntro:
      "B2B sales cycles take longer than impulse retail purchases. We track steady commercial signals against your starting baseline:",
    commercialMeasures: [
      {
        title: "Target buyer visibility",
        description:
          "Whether the right job titles, industries, and regions are viewing your founder profile and engaging with your insights.",
      },
      {
        title: "Meaningful conversations",
        description:
          "Quality replies, inbound enquiries, and discovery calls booked with relevant decision makers.",
      },
      {
        title: "Sales cycle support",
        description:
          "How effectively your LinkedIn presence and supporting case material reinforce trust for prospects referred from other channels.",
      },
    ],
    engagementSteps: [
      {
        step: "Step 01",
        title: "Request a Free 15-Minute Intro Chat",
        description:
          "Share your B2B offer, typical contract value, and the regions or decision makers you want to reach.",
      },
      {
        step: "Step 02",
        title: "Profile & Commercial Fit Review",
        description:
          "We review your current LinkedIn presence and evaluate whether organic positioning, outreach, or paid ads makes the most commercial sense.",
      },
      {
        step: "Step 03",
        title: "Agree Scope & Founder Input Rhythm",
        description:
          "Set a realistic monthly workflow that keeps founder time light while keeping every post and message authentic.",
      },
      {
        step: "Step 04",
        title: "Execute, Measure & Refine",
        description:
          "Build steady visibility, track relevant conversations, and adjust messaging based on real buyer responses.",
      },
    ],
    howWeDoIt: [
      {
        title: "1. Strengthen Founder & Company Positioning",
        description:
          "Before responding to any message, B2B buyers inspect your profile. We align your profile and company page so prospects quickly see who you help and why you are credible.",
      },
      {
        title: "2. Share Grounded Industry Insights",
        description:
          "Instead of stiff announcements, we help plan practical posts and lessons that address the real operational questions your buyers face.",
      },
      {
        title: "3. Respectful, Targeted Outreach",
        description:
          "We identify relevant directors, founders, or procurement roles and approach conversations thoughtfully without automated spam.",
      },
      {
        title: "4. Selective LinkedIn Advertising (When Commercials Fit)",
        description:
          "When your contract value justifies LinkedIn's higher media costs, we place focused case examples and offers in front of defined industries and job titles.",
      },
    ],
    honestNote:
      "Many decision makers ignore generic copy-pasted outreach messages every day. Credible profile positioning paired with relevant, respectful communication gives you a much stronger basis for starting real B2B conversations.",
    faqs: [
      {
        question: "How much time does the founder need to contribute each month?",
        answer:
          "Usually 30 to 45 minutes a month for a brief insight call or voice notes, plus quick approval of drafted posts and handling qualified discovery calls when prospects reply.",
      },
      {
        question: "Should B2B activity come from the company page or the founder?",
        answer:
          "Usually both play a role, with the founder or senior leader taking the lead on outreach and insights. Decision makers tend to engage more readily with a credible individual than a faceless logo.",
      },
      {
        question: "Are LinkedIn Ads suitable for every B2B company?",
        answer:
          "Not always. LinkedIn clicks typically cost more than Google or Meta, so paid LinkedIn campaigns make the most sense when deal values support the acquisition cost. In other cases, profile positioning, founder content, and respectful outreach are a more practical starting point.",
      },
      {
        question: "Can LinkedIn help Sri Lankan businesses reach overseas clients?",
        answer:
          "Yes. It is a practical channel for building direct visibility and relationships with business leaders across Australia, the UK, Europe, Singapore, and the Middle East.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionPageData | undefined {
  return SOLUTIONS_LIST.find((s) => s.slug === slug);
}
