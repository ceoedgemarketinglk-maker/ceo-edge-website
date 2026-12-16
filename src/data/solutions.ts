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
      "Reach customers actively searching for what you sell on Google through structured Google Search Ads and practical website SEO.",
    eyebrow: "Google Ads & SEO",
    headline:
      "Show up at the exact moment someone is actively looking for what you sell.",
    intro:
      "Unlike social media where people are scrolling to relax, someone typing into Google already has a specific need. Whether they are searching for a trusted local service in Sri Lanka or a specialised supplier overseas, structured Google Ads and SEO help your business appear clearly, earn the click, and guide visitors into an enquiry.",
    whoItHelps: [
      "Service businesses, clinics, property, e-commerce, and B2B companies people actively search for",
      "Owners frustrated to see competitors appearing above them on Google every day",
      "Businesses that want high intent phone calls, form enquiries, or direct orders",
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
          "We avoid hype and write straightforward wording that matches what the searcher needs and explains why your business is worth contacting.",
      },
      {
        title: "3. Connect Clicks to a Helpful Page",
        description:
          "We review the page visitors land on so it answers immediate buying questions and makes calling, messaging on WhatsApp, or submitting a form straightforward.",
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
        question: "How quickly can Google Search bring enquiries?",
        answer:
          "Paid Google Search campaigns can start bringing relevant visitors within days of going live, whereas organic website ranking (SEO) builds steadily over three to six months.",
      },
      {
        question: "Why did our previous Google Ads waste money?",
        answer:
          "Common causes include overly broad keywords that trigger unrelated searches, missing conversion tracking, or sending visitors to a slow homepage instead of a clear page built around what they searched for.",
      },
      {
        question: "Do I pay Google directly or through you?",
        answer:
          "You always own your ad account and pay Google directly from your billing method so you see every dollar or rupee spent with full transparency.",
      },
      {
        question: "Does Google Business Profile matter in Sri Lanka?",
        answer:
          "Yes. For local services, clinics, salons, restaurants, and showrooms, appearing cleanly on Google Maps with accurate details and genuine reviews often drives strong local enquiries.",
      },
    ],
  },
  {
    slug: "meta-growth",
    navLabel: "Facebook & Instagram Advertising",
    shortTagline: "Structured Meta campaigns built for qualified enquiries",
    seoTitle: "Facebook & Instagram Advertising | CEO Edge Marketing",
    seoDescription:
      "Move beyond random boosted posts on Facebook and Instagram with structured Meta Ads, clear creative direction, and better enquiry qualification.",
    eyebrow: "Facebook & Instagram Advertising",
    headline:
      "Move beyond ad-hoc boosted posts to structured campaigns built for genuine buyers.",
    intro:
      "Many small businesses start with the Boost Post button and see reactions and messages without clear sales results. Structured Facebook and Instagram advertising pairs clear creative messaging, proper Meta Ads Manager setup, and upfront qualifying questions so your budget works toward relevant enquiries and orders.",
    whoItHelps: [
      "Consumer brands, retail, food products, home improvement, education, and local services",
      "Businesses receiving 'price?' comments and inbox messages that go silent",
      "Founders introducing an offer that buyers need to see and understand before searching",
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
        question: "When should we use Ads Manager instead of the Boost button?",
        answer:
          "Boosting can serve simple visibility goals, but Meta Ads Manager is far better suited when you need structured lead forms, conversion tracking, multiple ad tests, and tighter control over enquiry quality.",
      },
      {
        question: "Can Facebook and Instagram ads send enquiries straight to WhatsApp?",
        answer:
          "Yes. WhatsApp works well in Sri Lanka and regional markets when your ad provides enough context upfront and your reply guides the buyer cleanly toward the next step.",
      },
      {
        question: "Do we need expensive studio video shoots?",
        answer:
          "Not necessarily. Well-lit phone videos, authentic product demonstrations, and real customer moments often build more trust than overly polished studio ads.",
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
      "Build corporate credibility and reach B2B decision makers on LinkedIn through profile positioning, practical content, respectful outreach, and selective ads.",
    eyebrow: "LinkedIn & B2B Marketing",
    headline:
      "Build authority with corporate buyers and overseas clients without pushy sales pitches.",
    intro:
      "When you sell B2B services, consulting, manufacturing, or technical solutions, buyers rarely purchase on impulse. They review your founder's profile, assess your credibility, and involve colleagues before approving a supplier. We help you use LinkedIn cleanly to earn trust and open relevant business conversations.",
    whoItHelps: [
      "Consultancies, exporters, B2B suppliers, agencies, and professional service firms",
      "Sri Lankan companies looking to build commercial relationships with overseas clients",
      "Founders who want credible business conversations rather than ignored cold pitches",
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
        question: "Should B2B activity come from the company page or the founder?",
        answer:
          "Usually both play a role, with the founder or senior leader taking the lead on outreach and insights. Decision makers tend to engage more readily with a credible individual than a faceless logo.",
      },
      {
        question: "Are LinkedIn Ads suitable for every B2B company?",
        answer:
          "Not always. LinkedIn clicks typically cost more than Google or Meta, so paid LinkedIn campaigns make the most sense when deal values support the acquisition cost. In other cases, profile positioning and founder content are a more practical starting point.",
      },
      {
        question: "Can LinkedIn help Sri Lankan businesses reach overseas clients?",
        answer:
          "Yes. It is a practical channel for building direct visibility and relationships with business leaders across Australia, the UK, Europe, Singapore, and the Middle East.",
      },
      {
        question: "How long does LinkedIn B2B momentum take?",
        answer:
          "Profile improvements and targeted conversations can begin within the first few weeks, while consistent publishing builds broader recognition over two to three months.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionPageData | undefined {
  return SOLUTIONS_LIST.find((s) => s.slug === slug);
}
