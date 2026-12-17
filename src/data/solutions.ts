export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionServiceCard {
  number: string;
  title: string;
  description: string;
  outcomeLabel: "Your output" | "The aim";
  outcomeText: string;
}

export interface SolutionPlanPhase {
  timeframe: string;
  title: string;
  action: string;
  assessment: string;
}

export interface SolutionProofExample {
  heading: string;
  clientOrTitle: string;
  summary: string;
  ctaLabel?: string;
  ctaHref?: string;
  annotations?: {
    label: string;
    detail: string;
  }[];
  visualBadge?: string;
}

export interface SolutionScopeBlock {
  mode: "strategy" | "google" | "meta" | "linkedin";
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  metaOptions?: {
    title: string;
    description: string;
  }[];
  twoColumn?: {
    leftHeading: string;
    leftPoints: string[];
    rightHeading: string;
    rightPoints: string[];
  };
  reviewFocus?: string;
  howToStartSteps?: {
    step: string;
    title: string;
    detail: string;
  }[];
  ownershipNote?: string;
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
  supportingLine?: string;
  heroFootnote: string;
  fitStatement: string;
  heroVisualKind: "strategy" | "google" | "meta" | "linkedin";
  heroVisualAlt: string;
  heroVisualLabel?: string;
  cardsSectionEyebrow: string;
  cardsSectionHeading: string;
  cardsSectionIntro: string;
  relationshipNote?: string;
  serviceCards: SolutionServiceCard[];
  planPhases?: SolutionPlanPhase[];
  planDisclaimer?: string;
  proofExample: SolutionProofExample;
  scopeBlock: SolutionScopeBlock;
  faqHeading: string;
  faqs: SolutionFaq[];
  closingHeading: string;
  closingBody: string;
}

export const SOLUTIONS_LIST: SolutionPageData[] = [
  {
    slug: "customer-journey-strategy",
    navLabel: "Marketing Strategy",
    shortTagline: "Paid strategy session and written 90-Day Priority Plan",
    seoTitle: "Marketing Strategy & Customer Journey | CEO Edge Marketing",
    seoDescription:
      "Clarify your customer focus, offer and enquiry journey through a paid strategy session and written 90-Day Priority Plan with Tishan Samaranayake.",
    eyebrow: "Marketing Strategy & Customer Journey",
    headline:
      "Understand your customers. Decide what to say. Know what to do next.",
    intro:
      "When enquiries are not turning into steady sales, it helps to understand where the customer journey is losing momentum. I review your customer focus, offer, messaging and enquiry process, then bring the relevant priorities together in a written 90-Day Priority Plan.",
    heroFootnote:
      "Paid strategy session. Written priorities. Optional implementation support.",
    fitStatement:
      "Useful when you are unsure which customers to prioritise, what your marketing should say, or whether your next investment should be advertising, content or website improvements.",
    heroVisualKind: "strategy",
    heroVisualAlt:
      "Sample marketing strategy plan showing customer focus, journey gaps and priority actions.",
    cardsSectionEyebrow: "What Your Strategy Review Covers",
    cardsSectionHeading: "Six areas I use to understand your situation",
    cardsSectionIntro:
      "The depth of each area depends on the agreed scope and the information available. Your written plan brings the relevant findings together and identifies what deserves attention first.",
    relationshipNote:
      "These six areas guide the review. The 90-Day Priority Plan is the written output that turns the relevant findings into a manageable sequence of actions — specifying what needs doing, who should do it and how progress will be reviewed.",
    serviceCards: [
      {
        number: "01",
        title: "Customer Focus",
        description:
          "Which customers have the strongest need, fit your capabilities and make commercial sense to serve? I use your available sales and enquiry evidence to prioritise the audience.",
        outcomeLabel: "Your output",
        outcomeText:
          "A focused customer profile and the reasons for choosing it.",
      },
      {
        number: "02",
        title: "Positioning & Offer",
        description:
          "What does a buyer need to understand before choosing you? I review your offer, inclusions and reasons to choose your business against the alternatives buyers actually compare.",
        outcomeLabel: "Your output",
        outcomeText: "Priority offer and messaging recommendations.",
      },
      {
        number: "03",
        title: "Customer Journey",
        description:
          "What happens between discovering your business, making an enquiry, receiving a quote and buying? I identify unanswered questions and points where progress slows.",
        outcomeLabel: "Your output",
        outcomeText: "A practical review of the most important journey gaps.",
      },
      {
        number: "04",
        title: "Content Direction",
        description:
          "What should your customers understand before they feel ready to enquire? I connect common questions and objections with useful explanations and appropriate formats.",
        outcomeLabel: "Your output",
        outcomeText: "Priority content themes, topics and example angles.",
      },
      {
        number: "05",
        title: "Channels & Budget",
        description:
          "Where can you reach suitable customers within your budget and delivery capacity? I assess the role of Google, Meta, LinkedIn, content and existing referral sources.",
        outcomeLabel: "Your output",
        outcomeText: "A prioritised channel recommendation and test boundaries.",
      },
      {
        number: "06",
        title: "Measurement",
        description:
          "How will you judge whether the changes are helping? I identify the enquiry and sales information you need and the practical limits of the data available.",
        outcomeLabel: "Your output",
        outcomeText: "A measurement checklist and review priorities.",
      },
    ],
    planDisclaimer:
      "Illustrative structure only. Actual actions and timing depend on the review, available evidence and implementation capacity.",
    planPhases: [
      {
        timeframe: "Days 1–30",
        title: "Clarify and prioritise",
        action:
          "Confirm the priority customer group. Address the main gaps in offer clarity, enquiry information or quote follow-up.",
        assessment:
          "Are enquiries better matched? Does the next step make sense to buyers?",
      },
      {
        timeframe: "Days 31–60",
        title: "Implement and test",
        action:
          "Put the agreed changes into use. Where appropriate, run a focused channel test with an agreed budget and measurement approach.",
        assessment:
          "What is the enquiry quality, follow-up progression and acquisition cost?",
      },
      {
        timeframe: "Days 61–90",
        title: "Review and decide",
        action:
          "Compare the available results with the starting position. Decide what to continue, adjust or stop.",
        assessment:
          "Which actions deserve further time or spend, and what remains uncertain?",
      },
    ],
    proofExample: {
      heading: "Practical thinking, applied to real businesses",
      clientOrTitle: "KeepUp Elevators & Senodha Foods",
      summary:
        "KeepUp Elevators aligned landing-page information and enquiry questions around the details needed for useful project conversations and quotations. Senodha Foods organised wholesale quotation information around quantities, serving economics and delivery terms to support buyer evaluation.",
      ctaLabel: "View client stories",
      ctaHref: "/stories/",
      annotations: [
        {
          label: "KeepUp Elevators",
          detail:
            "Aligned landing-page details and enquiry prompts around project context needed for quotations.",
        },
        {
          label: "Senodha Foods",
          detail:
            "Structured wholesale quote details across quantities, serving economics and delivery terms.",
        },
      ],
    },
    scopeBlock: {
      mode: "strategy",
      eyebrow: "The Session, Written Plan and Next Step",
      heading: "A focused session. A written plan you can use.",
      paragraphs: [
        "The Customer Journey Strategy Session is a paid, 60- to 75-minute working session directly with me. We review the information available, discuss the most important constraint and agree which actions deserve priority.",
        "After the session, you receive a written 90-Day Priority Plan covering the main findings, recommended actions, responsibilities, dependencies and measures for reviewing progress. Preparation requirements, the fee and the plan delivery date are confirmed before booking.",
      ],
      howToStartSteps: [
        {
          step: "01",
          title: "Free intro call",
          detail:
            "Share what you sell, what you have tried and where progress is slowing.",
        },
        {
          step: "02",
          title: "Agree the paid scope",
          detail:
            "Confirm the fee, useful background information and written-plan delivery date.",
        },
        {
          step: "03",
          title: "Work through the session and plan",
          detail:
            "Use the recommendations with your team or discuss ongoing support.",
        },
      ],
      ownershipNote:
        "You keep ownership of your written plan. Implementation can be handled in-house or scoped with CEO Edge Marketing. There is no obligation to purchase ongoing campaign management after the session.",
    },
    faqHeading: "Questions before you book",
    faqs: [
      {
        question: "What should I prepare?",
        answer:
          "We agree a short list before booking. It may include your website, recent enquiries or quotations, your main offers and basic context on margins and delivery capacity. You also need 60 to 75 minutes for the working session.",
      },
      {
        question: "Does the plan include implementation?",
        answer:
          "The session includes the agreed strategy work and written plan. Content production, website development, tracking installation and campaign management are scoped separately where required.",
      },
      {
        question: "Do I need an ongoing retainer?",
        answer:
          "No. You can use the plan with your own team and decide separately whether you want ongoing support.",
      },
      {
        question: "Who leads the work?",
        answer:
          "You work directly with me — Tishan Samaranayake. I lead the review and explain the priorities in practical business terms.",
      },
    ],
    closingHeading: "Know what deserves attention next.",
    closingBody:
      "Tell me what you sell and where customers seem to lose momentum. Start with a quick 15-minute intro call — no obligation.",
  },
  {
    slug: "google-growth",
    navLabel: "Google Ads",
    shortTagline: "Monthly Google Ads management; Search-led scope",
    seoTitle: "Google Ads Management for Businesses | CEO Edge Marketing",
    seoDescription:
      "Monthly Google Ads management covering research, campaign setup, ad copy, tracking and optimisation. Discuss a scope built around your business.",
    eyebrow: "Google Ads Management",
    headline: "Reach customers searching for what you offer.",
    intro:
      "I build and manage Google Ads campaigns around your services, target locations and the enquiries or sales that matter to your business. From keyword research and ad copy to conversion tracking and ongoing optimisation, the agreed work is delivered through a clear monthly scope.",
    heroFootnote:
      "Monthly campaign management. Advertising spend paid separately to Google.",
    fitStatement:
      "For businesses whose customers search online for the products or services they offer, and teams that need an accountable partner to manage their Google advertising.",
    heroVisualKind: "google",
    heroVisualAlt:
      "Example Google Search ad and landing page used to explain campaign management.",
    cardsSectionEyebrow: "What I Manage for Your Google Ads",
    cardsSectionHeading: "Six areas of Google Ads management",
    cardsSectionIntro:
      "Your scope is agreed around your business goals, account condition and available budget. I can start with a new account or take over existing campaigns after reviewing the setup.",
    relationshipNote:
      "Google Search is the starting scope described here. Shopping, Performance Max, Display or YouTube campaigns can be discussed where they suit your business and are included in the proposal. SEO and Google Business Profile management are separate services.",
    serviceCards: [
      {
        number: "01",
        title: "Search & Account Research",
        description:
          "I review what people search for, which services or products you want to promote, target locations and any existing account history. I check whether the available demand and likely costs support a sensible campaign.",
        outcomeLabel: "The aim",
        outcomeText: "Focus the budget on relevant buying situations.",
      },
      {
        number: "02",
        title: "Campaign Setup & Ad Copy",
        description:
          "I structure campaigns around the agreed priorities, write relevant search ads and prepare suitable ad assets. The ad message is aligned with the offer and destination page so customers understand the next step.",
        outcomeLabel: "The aim",
        outcomeText: "Make the offer clear from search to enquiry.",
      },
      {
        number: "03",
        title: "Conversion Tracking",
        description:
          "I set up or review measurement for the agreed actions, such as submitted forms, tracked calls or purchases — distinguishing those outcomes from surface clicks on a phone number or WhatsApp link.",
        outcomeLabel: "The aim",
        outcomeText: "Make campaign decisions using meaningful actions.",
      },
      {
        number: "04",
        title: "Landing-Page Alignment",
        description:
          "I review whether the page answers essential questions about your offer, coverage, credibility and next step, and identify priority changes that could help relevant visitors enquire or buy. Website builds and substantial development are separately scoped.",
        outcomeLabel: "The aim",
        outcomeText: "Support clearer conversion after the click.",
      },
      {
        number: "05",
        title: "Ongoing Optimisation",
        description:
          "I review available search terms, exclusions, ads, locations, bidding and spending — testing changes where the evidence supports them and protecting campaigns already bringing useful results.",
        outcomeLabel: "The aim",
        outcomeText: "Improve relevance and control avoidable spend.",
      },
      {
        number: "06",
        title: "Monthly Reporting & Direction",
        description:
          "I explain spending, measured outcomes, changes made and next priorities. With your team’s feedback, I assess enquiry quality and sales progression alongside platform reporting.",
        outcomeLabel: "The aim",
        outcomeText: "Connect advertising decisions with commercial outcomes.",
      },
    ],
    proofExample: {
      heading: "From search to a useful next step",
      clientOrTitle: "SupplementShop",
      summary:
        "Structured Google Search campaigns, conversion tracking and product information around relevant buyer searches — connecting the advertising setup with the destination customers reached after clicking.",
      ctaLabel: "View the SupplementShop story",
      ctaHref: "/stories/#supplementshop",
      annotations: [
        {
          label: "Search intent",
          detail:
            "Targeted product and category queries matched with clear commercial pages.",
        },
        {
          label: "Destination clarity",
          detail:
            "Connected ad clicks to relevant product details and tracked conversion actions.",
        },
      ],
    },
    scopeBlock: {
      mode: "google",
      eyebrow: "Monthly Scope and Fees",
      heading: "Monthly management, with clear costs",
      paragraphs: [
        "Your monthly management fee is based on the work required: campaign scope, target markets, account complexity, measurement needs and reporting. Any initial setup, additional technical work or landing-page production is identified separately in your proposal.",
        "Your advertising budget is separate from service fees and is paid directly to Google through your business’s advertising account. We agree the budget and scope before launch. You retain ownership of your account and access to its campaign history.",
        "I monitor and refine the campaigns during the engagement and review performance and priorities with you each month.",
      ],
      twoColumn: {
        leftHeading: "What I handle",
        leftPoints: [
          "Agreed research, setup, ad copy, tracking work, optimisation and reporting.",
          "Recommendations based on campaign evidence and available sales feedback.",
        ],
        rightHeading: "What your team contributes",
        rightPoints: [
          "Accurate offer and service information, suitable account access and timely approvals.",
          "Prompt enquiry responses, quotations and feedback on lead quality and won sales.",
        ],
      },
      reviewFocus:
        "Relevant enquiries or purchases, cost per qualified enquiry or customer where measurable, and the relationship between spend and sales value. Clicks and search visibility help diagnose performance; your business outcomes guide the decisions.",
    },
    faqHeading: "Common questions about Google Ads management",
    faqs: [
      {
        question: "Can you manage our existing Google Ads account?",
        answer:
          "Yes. I review your campaigns, available history and measurement before recommending what to retain, improve or rebuild. The takeover scope is agreed before changes are made.",
      },
      {
        question: "How much should we spend on advertising?",
        answer:
          "I assess search demand, likely click costs, conversion performance and what a customer is worth to your business. We then agree a budget you can afford to test — there is no single budget that suits every business.",
      },
      {
        question: "Do you rebuild the landing page as part of management?",
        answer:
          "I review the destination and recommend priority improvements. Copy changes, new landing pages or development can be included where agreed; the proposal makes those costs clear.",
      },
      {
        question: "Does this include SEO or Google Business Profile management?",
        answer:
          "The core service on this page is paid Google Ads management. SEO and Google Business Profile support can be scoped separately where they fit your goals.",
      },
      {
        question: "How quickly will we know whether the campaigns are working?",
        answer:
          "Timing depends on demand, budget, tracking and your sales cycle. I review early delivery and enquiry relevance, then use enough reliable outcome data to guide decisions. Sales results and profitability are assessed over the period relevant to your business.",
      },
    ],
    closingHeading: "Need someone to run your Google Ads?",
    closingBody:
      "Tell me about your services, target locations and current campaigns. We will discuss the management and setup support your business needs on a quick 15-minute intro call.",
  },
  {
    slug: "meta-growth",
    navLabel: "Facebook & Instagram Ads",
    shortTagline:
      "Monthly Meta campaign management + agreed creative/video support",
    seoTitle: "Facebook & Instagram Ads Management | CEO Edge Marketing",
    seoDescription:
      "Monthly Facebook and Instagram campaign management with ad strategy, creative and video support scoped to your business. Speak with Tishan Samaranayake.",
    eyebrow: "Facebook & Instagram Advertising",
    headline:
      "Ad strategy, creative and campaign management, working together.",
    intro:
      "I plan and manage Facebook and Instagram campaigns around your offer, your audience and the enquiries or sales you want to generate. Need help with the ads themselves? I can also coordinate copy, designs and video content through an agreed monthly scope.",
    heroFootnote:
      "Monthly campaign management. Creative and video support scoped to your needs.",
    fitStatement:
      "For businesses that need to show customers what they offer, explain its value and turn attention into relevant enquiries or purchases through Facebook and Instagram.",
    heroVisualKind: "meta",
    heroVisualAlt:
      "Example image and video ad creatives for Facebook and Instagram campaigns.",
    cardsSectionEyebrow: "What I Manage for Your Meta Campaigns",
    cardsSectionHeading: "Six areas of Facebook and Instagram delivery",
    cardsSectionIntro:
      "Campaign planning, creative and ongoing management work together under one clear scope matched to the support your business needs.",
    relationshipNote:
      "Your proposal specifies the campaigns, creative quantities, video deliverables, revisions, approvals and reporting included. Organic posting, community management and live customer replies are included only where expressly agreed.",
    serviceCards: [
      {
        number: "01",
        title: "Campaign Strategy & Offer",
        description:
          "I define the campaign objective, priority audience and offer, then develop messages around the customer situations that matter — agreeing whether the next step should be an enquiry, conversation, booking or purchase.",
        outcomeLabel: "The aim",
        outcomeText: "Give each campaign a clear commercial job.",
      },
      {
        number: "02",
        title: "Ad Copy & Graphic Design",
        description:
          "I develop the agreed ad messages and visual assets, including image ads and placement variations where required. Use existing materials or scope new campaign creative.",
        outcomeLabel: "The aim",
        outcomeText: "Present the offer clearly across placements.",
      },
      {
        number: "03",
        title: "Video Concepts & Creation",
        description:
          "I help turn useful demonstrations, explanations and genuine business expertise into video ads. Support can include concepts, scripts, recording guidance, editing and production arrangements depending on the agreed brief.",
        outcomeLabel: "The aim",
        outcomeText: "Turn practical explanations into engaging video.",
      },
      {
        number: "04",
        title: "Setup, Tracking & Enquiry Flow",
        description:
          "I build or restructure campaigns in Meta Ads Manager, configure the agreed measurement and review the destination — whether website, instant form or messaging route.",
        outcomeLabel: "The aim",
        outcomeText: "Make the next step useful and measurable.",
      },
      {
        number: "05",
        title: "Ongoing Optimisation",
        description:
          "I monitor delivery and spending, review audience and creative performance, and test appropriate changes. Your team’s feedback on enquiry quality guides what to continue, refresh or stop.",
        outcomeLabel: "The aim",
        outcomeText:
          "Put budget behind ads bringing useful enquiries or sales.",
      },
      {
        number: "06",
        title: "Monthly Reporting & Priorities",
        description:
          "I explain results, changes and next steps in plain business language. For enquiry campaigns, I review lead quality and sales progression; for online sales, I assess purchases and value where tracking supports it.",
        outcomeLabel: "The aim",
        outcomeText:
          "Judge progress using the outcome the campaign was built for.",
      },
    ],
    proofExample: {
      heading: "Creative with a clear next step",
      clientOrTitle: "KeepUp Elevators",
      summary:
        "Paired Meta advertising with landing-page information and project questions to give early conversations useful context for an elevator enquiry.",
      ctaLabel: "View the KeepUp Elevators story",
      ctaHref: "/stories/#keepup-elevators",
      annotations: [
        {
          label: "Audience & message",
          detail:
            "Speaks to homeowners evaluating practical lift suitability and project planning.",
        },
        {
          label: "Next step",
          detail:
            "Connects ad interest to clear landing-page details and structured project questions.",
        },
      ],
    },
    scopeBlock: {
      mode: "meta",
      eyebrow: "Monthly Scope and Fees",
      heading: "Choose the support your campaigns need",
      paragraphs: [
        "Your monthly fee reflects the work required, including campaign scope, creative production, video needs and reporting. Any initial setup or additional production costs are identified separately in your proposal.",
        "Advertising spend is separate from service fees and is paid directly to Meta through your business’s ad account. You retain ownership of your accounts and campaign history. We agree the scope, budget and approval process before launch.",
        "I monitor and refine campaigns during the engagement, with a monthly review of results and next priorities. Creative is refreshed when the evidence and agreed production scope call for it.",
      ],
      metaOptions: [
        {
          title: "Campaign management",
          description:
            "For businesses with suitable existing creative. I manage the agreed strategy, setup, campaign delivery, optimisation and reporting.",
        },
        {
          title: "Management + creative support",
          description:
            "For businesses that also need ad copy, design or video help. We agree the production work alongside campaign management.",
        },
      ],
      ownershipNote:
        "Your team provides accurate offer details, business knowledge, approvals and access to any existing materials you want used. Your team handles customer replies, quotations and sales, and tells me which enquiries are suitable. Any filming access or on-camera input is agreed as part of the production brief.",
    },
    faqHeading: "Questions about Meta campaigns, creative and costs",
    faqs: [
      {
        question: "Can you create the images and videos?",
        answer:
          "Yes. Copywriting, design and video support can be included in your scope. We agree the assets, production approach, quantities and revisions before starting. Existing business materials can also be used where suitable.",
      },
      {
        question: "Can you take over our current campaigns?",
        answer:
          "Yes. I review the account, tracking, creative and available results before recommending what to retain or change. We agree the takeover scope and access arrangements first.",
      },
      {
        question: "Who responds to leads and messages?",
        answer:
          "Your team handles live enquiries, quotations and sales conversations. I can help structure the handover and opening questions, and use your feedback to improve campaign relevance.",
      },
      {
        question: "Are ad spend and creative costs included in one fee?",
        answer:
          "The proposal separates service fees from the advertising budget paid to Meta. It also explains the creative and video production included and any additional setup or production charges.",
      },
      {
        question: "How will we judge campaign performance?",
        answer:
          "We agree the outcome before launch. For lead generation, I review suitable enquiries and their progression; for online sales, I review purchases and value where measurement allows. Reach, clicks and video engagement help explain performance, while commercial outcomes guide decisions.",
      },
    ],
    closingHeading: "Need help with your campaigns and creative?",
    closingBody:
      "Tell me about your offer, current advertising and the support you need. We will discuss a monthly scope for management, creative or both on a quick 15-minute intro call.",
  },
  {
    slug: "linkedin-b2b",
    navLabel: "LinkedIn Ads",
    shortTagline:
      "Monthly LinkedIn campaign management + agreed creative/video support",
    seoTitle: "LinkedIn Ads Management & Creative Support | CEO Edge Marketing",
    seoDescription:
      "Monthly LinkedIn Ads management for B2B businesses. Campaign strategy, audience targeting, creative, video support and optimisation scoped to your needs.",
    eyebrow: "LinkedIn Ads Management",
    headline:
      "LinkedIn campaigns built around the businesses you want to win.",
    intro:
      "I plan, coordinate creative for and manage LinkedIn advertising for businesses selling to other businesses. From audience selection and campaign setup to ad creative, video support and ongoing optimisation, the work runs through an agreed monthly scope.",
    supportingLine:
      "Whether the next step is an enquiry, consultation or product demonstration, the campaign is shaped around your offer, your buyers and how your sales process works.",
    heroFootnote:
      "Monthly campaign management. Creative support matched to your offer and audience.",
    fitStatement:
      "For B2B businesses reaching specific industries, company sizes and buying roles where clear positioning, credible assets and structured follow-up support commercial conversations.",
    heroVisualKind: "linkedin",
    heroVisualAlt:
      "Example LinkedIn ad with a business enquiry form, illustrating campaign and creative management.",
    cardsSectionEyebrow: "What I Manage for Your LinkedIn Campaigns",
    cardsSectionHeading: "Six areas of LinkedIn campaign delivery",
    cardsSectionIntro:
      "We agree the support your business needs before starting. The scope can include campaign strategy, setup, creative development, video support and ongoing management.",
    relationshipNote:
      "Campaign quantities, markets, creative assets, video deliverables, revisions and reporting are confirmed in your proposal. Founder content, profile improvements, personal outreach and advanced CRM integrations can be discussed separately.",
    serviceCards: [
      {
        number: "01",
        title: "Audience & Campaign Strategy",
        description:
          "I define the businesses and buying roles the campaigns should reach, the offer and the next action. Targeting can draw on location, industry, company size, job function and seniority.",
        outcomeLabel: "The aim",
        outcomeText: "Connect the campaign with relevant business buyers.",
      },
      {
        number: "02",
        title: "Ad Copy, Design & Video",
        description:
          "I develop the agreed messages and assets, including image ads, documents and video — using your existing materials or scoping new design, scripting, editing and production support.",
        outcomeLabel: "The aim",
        outcomeText: "Explain the offer in a credible, useful format.",
      },
      {
        number: "03",
        title: "Campaign Setup & Tracking",
        description:
          "I build or restructure campaigns in your LinkedIn advertising account, configure audiences and budgets, and set up or review tracking for the actions that matter to the business.",
        outcomeLabel: "The aim",
        outcomeText: "Create a usable foundation for delivery and measurement.",
      },
      {
        number: "04",
        title: "Lead Forms & Enquiry Experience",
        description:
          "I choose between LinkedIn Lead Gen Forms and your website according to the offer and information buyers need, then review qualification questions, next steps and the lead handover.",
        outcomeLabel: "The aim",
        outcomeText: "Make it easier to respond and follow up effectively.",
      },
      {
        number: "05",
        title: "Ongoing Testing & Budget Control",
        description:
          "I monitor spending and campaign delivery, then test appropriate changes to audiences, messages, formats and offers. Budget decisions reflect the available evidence and enquiry quality.",
        outcomeLabel: "The aim",
        outcomeText: "Improve relevance while keeping spending accountable.",
      },
      {
        number: "06",
        title: "Monthly Reporting & Sales Feedback",
        description:
          "I explain spending, outcomes, changes made and next priorities. Where your sales records allow, enquiries are connected with suitable conversations, opportunities and won business.",
        outcomeLabel: "The aim",
        outcomeText: "Assess contribution across the relevant sales cycle.",
      },
    ],
    proofExample: {
      heading: "See how a B2B campaign comes together",
      clientOrTitle: "Illustrative B2B campaign concept",
      summary:
        "A useful campaign connects a specific business problem with a clear offer and an appropriate next step. Here is how the audience, offer, creative format and response path fit together.",
      annotations: [
        {
          label: "Audience",
          detail:
            "Relevant B2B industries, company sizes and buying or decision-making roles.",
        },
        {
          label: "Offer",
          detail:
            "A practical consultation, product demonstration, service brief or commercial guide.",
        },
        {
          label: "Creative and destination",
          detail:
            "One focused feed ad paired with a simple lead form or dedicated landing page.",
        },
        {
          label: "Rationale",
          detail:
            "Demonstrates how a specific problem and clear next step frame an illustrative B2B campaign.",
        },
      ],
    },
    scopeBlock: {
      mode: "linkedin",
      eyebrow: "Monthly Scope and Fees",
      heading: "Monthly management, shaped around your needs",
      paragraphs: [
        "Some businesses have strong existing materials and need someone to manage the campaigns. Others need help with strategy, copy, design, documents and video content. We agree the mix of work before starting.",
        "Your monthly fee reflects the campaigns, markets, creative support and reporting involved. Initial setup, additional production and advanced technical work are identified separately in your proposal.",
        "LinkedIn advertising spend is separate from service fees and is paid directly to LinkedIn through your business’s advertising account. You retain account ownership and access to the campaign history.",
        "I manage and refine the campaigns during the engagement, with a monthly review of performance and priorities. Your team provides accurate business information, approvals and feedback on enquiry quality, and handles sales conversations.",
      ],
      reviewFocus:
        "Enquiry relevance, qualified conversations and sales progression alongside campaign delivery and costs, assessed across your relevant B2B sales cycle.",
    },
    faqHeading: "Common questions about LinkedIn Ads management",
    faqs: [
      {
        question: "Can you manage campaigns we already run?",
        answer:
          "Yes. I review your setup, tracking and available performance data before recommending what to retain, improve or rebuild. The scope and access requirements are agreed first.",
      },
      {
        question: "Can you create the ads, documents and videos?",
        answer:
          "Yes. Copywriting, design and video support can be included in the agreed scope. We confirm the assets, production approach and approval process before starting.",
      },
      {
        question: "Does this include founder posts and personal outreach?",
        answer:
          "The core service is paid LinkedIn campaign management. Founder content, profile improvements and personal outreach support can be discussed separately where they support your goals.",
      },
      {
        question: "Is LinkedIn advertising suitable for our business?",
        answer:
          "I assess your audience, offer, customer value, available budget and sales process before recommending a campaign — along with how much explanation and follow-up buyers need before deciding.",
      },
      {
        question: "How do we measure progress?",
        answer:
          "I review enquiry relevance, qualified conversations and sales progression alongside campaign delivery and costs. Where tracking and sales data allow, reporting connects activity with opportunities and customers acquired, assessed against your sales cycle.",
      },
    ],
    closingHeading: "Need someone to manage your LinkedIn campaigns?",
    closingBody:
      "Tell me about your offer, target businesses and current advertising. We will discuss the campaign management and creative support your business needs on a quick 15-minute intro call.",
  },
];

export function getSolutionBySlug(slug: string): SolutionPageData | undefined {
  return SOLUTIONS_LIST.find((s) => s.slug === slug);
}
