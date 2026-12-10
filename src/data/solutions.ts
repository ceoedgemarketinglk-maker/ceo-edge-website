export interface SolutionFaq {
  question: string;
  answer: string;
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
  whoItHelps: string[];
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
    navLabel: "Customer Journey Strategy",
    shortTagline: "Understand your buyers and fix where inquiries fall off",
    seoTitle: "Customer Journey Strategy | CEO Edge Marketing",
    seoDescription:
      "Understand how your buyers think, clarify your message, and turn everyday website and WhatsApp inquiries into paying customers.",
    eyebrow: "SOLUTION • CUSTOMER JOURNEY STRATEGY",
    headline:
      "Before spending another rupee or dollar on ads, make sure your customer path actually works.",
    intro:
      "Most businesses do not have an advertising problem—they have a clarity and trust gap. When a potential customer hears about you, visits your page, or sends a WhatsApp message, small moments of confusion quietly cost you the sale. We sit down with you to map that entire journey from first impression to loyal customer.",
    whoItHelps: [
      "Businesses getting clicks, likes, or messages that rarely turn into real sales",
      "Founders tired of guessing what to say on their website, social pages, or WhatsApp",
      "Growing teams wanting one clear, realistic 90-day plan before scaling ad spend",
    ],
    howWeDoIt: [
      {
        title: "1. Listen to Your Best & Lost Customers",
        description:
          "We look closely at who already buys from you, what questions they ask before saying yes, and where hesitant buyers quietly drop off.",
      },
      {
        title: "2. Sharpen Your Message & Offer",
        description:
          "We strip away confusing industry language and rewrite how you explain what you do—so a buyer understands why you are the right choice within seconds.",
      },
      {
        title: "3. Smooth Out Website & WhatsApp Follow-Up",
        description:
          "We review your landing pages, inquiry forms, and WhatsApp reply flow so genuine prospects get helpful, human answers instead of waiting or wandering off.",
      },
      {
        title: "4. Pick the Right Channels in the Right Order",
        description:
          "You leave with a practical roadmap showing whether Google, Meta, or LinkedIn deserves your focus first—matched to your budget and stage.",
      },
    ],
    honestNote:
      "If your website confuses visitors or your WhatsApp replies take half a day, running bigger ads will only burn money faster. Fix the welcome mat first—then invite more guests.",
    faqs: [
      {
        question: "Do I need a huge monthly budget before doing a Customer Journey Strategy?",
        answer:
          "No. In fact, smaller and growing businesses benefit the most because getting the message and customer path right prevents wasted ad spend from day one.",
      },
      {
        question: "Is this a long, theoretical slide deck?",
        answer:
          "Never. Everything we put together is written in plain English with practical next steps—what to say on your site, what to change in your WhatsApp replies, and which platform to focus on first.",
      },
      {
        question: "Can we start with a single strategy session first?",
        answer:
          "Yes. Our 60–75 minute Customer Journey Strategy Session is designed for exactly that—and 100% of that fee is credited if we decide to partner monthly afterward.",
      },
      {
        question: "Do you work with businesses outside Sri Lanka?",
        answer:
          "Yes. While I am based in Colombo, I advise founders and service businesses across Australia, the UK, the Middle East, and Southeast Asia.",
      },
    ],
  },
  {
    slug: "google-growth",
    navLabel: "Google Growth",
    shortTagline: "Show up when ready-to-buy customers actively search",
    seoTitle: "Google Search Ads & Local SEO Explained Simply | CEO Edge Marketing",
    seoDescription:
      "Be the trusted answer when customers actively search for what you sell on Google—combining clear Search Ads and practical website SEO.",
    eyebrow: "SOLUTION • GOOGLE GROWTH",
    headline:
      "Show up at the exact moment someone is actively looking for what you sell.",
    intro:
      "Unlike social media where people are scrolling to relax, someone typing into Google already has a need right now. Whether they are searching for a trusted local service in Sri Lanka or a specialized supplier overseas, Google Growth helps your business appear clearly, earn their click, and guide them into an inquiry.",
    whoItHelps: [
      "Service businesses, clinics, property, automotive, and B2B companies people actively search for",
      "Owners frustrated to see competitors appearing above them on Google every day",
      "Businesses that want high-intent phone calls, form inquiries, or WhatsApp chats",
    ],
    howWeDoIt: [
      {
        title: "1. Focus Only on Buying Searches",
        description:
          "Instead of paying for broad, curious searches, we focus your budget on the exact phrases real buyers type when they are ready to compare and contact someone.",
      },
      {
        title: "2. Write Honest, Clear Ad Copy",
        description:
          "No hype or misleading promises—just clear wording that speaks to what the searcher needs and lets them know why your business is worth contacting.",
      },
      {
        title: "3. Connect Clicks to a Helpful Page",
        description:
          "We make sure the page people land on answers their key questions immediately and makes calling, messaging on WhatsApp, or submitting an inquiry effortless.",
      },
      {
        title: "4. Build Long-Term Search Visibility (SEO)",
        description:
          "Alongside paid Google ads, we strengthen your Google Business profile and website structure so more customers find you naturally over time without paying for every click.",
      },
    ],
    honestNote:
      "Google works brilliantly when people already know what they are looking for. If nobody searches for your product yet because it is brand new, we will tell you honestly and start with discovery on Meta or LinkedIn instead.",
    faqs: [
      {
        question: "How quickly can Google Search bring inquiries?",
        answer:
          "Paid Google Search campaigns can start bringing relevant visitors within days of going live, whereas natural website ranking (SEO) builds steadily over three to six months.",
      },
      {
        question: "Why did our previous Google Ads waste money?",
        answer:
          "Usually because campaigns were set too broadly—showing ads for unrelated searches—or because visitors landed on a slow homepage instead of a clear page built around what they searched for.",
      },
      {
        question: "Do I pay Google directly or through you?",
        answer:
          "You always own your account and pay Google directly from your card or billing method. You see every dollar or rupee spent with full transparency.",
      },
      {
        question: "Does Google Business Profile really matter in Sri Lanka?",
        answer:
          "Yes—hugely. For local services, clinics, salons, restaurants, and showrooms, showing up cleanly on Google Maps with real reviews often brings the highest-trust calls.",
      },
    ],
  },
  {
    slug: "meta-growth",
    navLabel: "Meta Growth",
    shortTagline: "Go beyond boosting posts on Facebook & Instagram",
    seoTitle: "Facebook & Instagram Growth Beyond Boosting Posts | CEO Edge Marketing",
    seoDescription:
      "Move beyond random post boosts on Facebook and Instagram with story-first campaigns built to attract genuine buyers.",
    eyebrow: "SOLUTION • META GROWTH (FACEBOOK & INSTAGRAM)",
    headline:
      "Stop hitting 'Boost Post' for likes. Start attracting people who genuinely want to buy.",
    intro:
      "Most Sri Lankan and global small businesses have tried the blue 'Boost Post' button—and ended up with plenty of reactions, random comments, and very few real customers. Meta Growth replaces guesswork with thoughtful storytelling, careful audience direction, and messages designed to filter in serious buyers.",
    whoItHelps: [
      "Consumer brands, retail, food & pantry products, beauty, education, and local services",
      "Businesses stuck getting 'price?' comments and inbox messages that go silent",
      "Founders introducing a product people need to see and understand before they search for it",
    ],
    howWeDoIt: [
      {
        title: "1. Craft Stories That Earn Attention",
        description:
          "People scroll past polished brochures. We help you shape simple, real-world visuals, short videos, and customer stories that make the right buyer pause and read.",
      },
      {
        title: "2. Structure Campaigns Properly—Not via Boost",
        description:
          "We run structured campaigns built around real inquiries, website visits, or store actions rather than vanity engagement.",
      },
      {
        title: "3. Pre-Qualify Before the Inbox",
        description:
          "Clear expectations, helpful pricing context, and guided inquiry questions keep casual browsers out and bring better conversations into your WhatsApp or inbox.",
      },
      {
        title: "4. Follow Up With Interested Visitors",
        description:
          "Most buyers need to see you a few times before trusting you. We show reassuring proof and helpful reminders to people who have already shown genuine interest.",
      },
    ],
    honestNote:
      "Facebook and Instagram are not magic vending machines—if a post doesn't clearly explain who it's for and why it helps them, paying Meta to show it to more people won't fix it. Great creative and clear messaging always come first.",
    faqs: [
      {
        question: "What is wrong with simply using the Boost Post button?",
        answer:
          "Boosting mainly asks Meta to find people likely to like, comment, or tap quickly—not people likely to think carefully and become paying customers. Proper campaign setup gives you far better control over who sees your message and what action they take.",
      },
      {
        question: "Can we send Facebook & Instagram ads straight to WhatsApp?",
        answer:
          "Yes—WhatsApp works wonderfully in Sri Lanka and many regional markets, as long as your ad gives enough context beforehand and your WhatsApp reply guides the buyer smoothly.",
      },
      {
        question: "Do we need expensive studio video shoots?",
        answer:
          "Not at all. Authentic, well-lit phone videos, real customer moments, and clear product demonstrations often outperform glossy studio ads because they feel human and trustworthy.",
      },
      {
        question: "How much should a small business spend to test Meta properly?",
        answer:
          "We tailor starting budgets to your product price and margins so you can learn safely without overcommitting, and only scale what clearly brings real inquiries.",
      },
    ],
  },
  {
    slug: "linkedin-b2b",
    navLabel: "LinkedIn B2B",
    shortTagline: "Reach decision-makers, corporate buyers & overseas clients",
    seoTitle: "LinkedIn B2B Positioning & Outreach | CEO Edge Marketing",
    seoDescription:
      "Reach corporate decision-makers, B2B buyers, and international clients on LinkedIn through credible positioning and warm, trust-first outreach.",
    eyebrow: "SOLUTION • LINKEDIN B2B",
    headline:
      "Win conversations with corporate buyers and overseas clients—without feeling pushy.",
    intro:
      "If you sell services, software, consulting, manufacturing, or B2B solutions to other companies, your buyers are rarely making decisions on a whim. They check who you are, look at your founder's credibility, and talk to advisors they trust. We help you show up on LinkedIn as that trusted peer.",
    whoItHelps: [
      "Consultancies, exporters, tech teams, agencies, and B2B service firms",
      "Sri Lankan companies wanting to win overseas retainers or international partnerships",
      "Founders who want decision-makers replying to them—not ignoring cold sales pitches",
    ],
    howWeDoIt: [
      {
        title: "1. Turn Your Profile Into a Credibility Page",
        description:
          "Before anyone replies to you on LinkedIn, they look at your personal profile. We polish your positioning so prospects immediately see who you help and why you're credible.",
      },
      {
        title: "2. Share Practical Insights That Show Expertise",
        description:
          "Instead of stiff corporate announcements, we help you share short, grounded thoughts and client lessons that speak directly to the problems your buyers face.",
      },
      {
        title: "3. Warm, Respectful Decision-Maker Outreach",
        description:
          "No automated spam. We build targeted lists of the exact founders, directors, or procurement heads you want to meet and start natural, human conversations.",
      },
      {
        title: "4. Back It Up With Selective LinkedIn Ads (When Right)",
        description:
          "When your deal size justifies it, we place helpful case stories and guides directly in front of specific industries and job titles.",
      },
    ],
    honestNote:
      "Everyone on LinkedIn gets robotic, copy-pasted sales pitches every morning—and ignores them instantly. Thoughtful positioning plus a genuinely human note beats high-volume cold blasting every single time.",
    faqs: [
      {
        question: "Should B2B outreach come from the company page or the founder?",
        answer:
          "Almost always from the founder or senior leader. People trust people, and decision-makers are far more likely to read and reply to a real person than a faceless company logo.",
      },
      {
        question: "Are LinkedIn ads worth it for smaller B2B businesses?",
        answer:
          "LinkedIn ads cost more per click than Google or Meta, so we only recommend them when your contract value makes sense. Often, founder content + personal outreach gives a much stronger starting return.",
      },
      {
        question: "Can LinkedIn help Sri Lankan exporters or agencies win overseas clients?",
        answer:
          "Yes—it is one of the cleanest ways for a Colombo-based team to build direct relationships with founders and leaders in Australia, the UK, Europe, Singapore, or the Middle East.",
      },
      {
        question: "How long does LinkedIn B2B momentum take?",
        answer:
          "Profile improvements and warm outreach can start conversations within the first few weeks, while consistent posting compounds your authority over two to three months.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionPageData | undefined {
  return SOLUTIONS_LIST.find((s) => s.slug === slug);
}
