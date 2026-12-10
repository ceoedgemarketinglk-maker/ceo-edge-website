export interface GuideArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  keyTakeaway: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const GUIDES_LIST: GuideArticle[] = [
  {
    slug: "why-boosting-facebook-posts-rarely-brings-sales",
    title:
      "Why Boosting Facebook Posts Rarely Brings Real Sales (And What to Do Instead)",
    category: "Social Media Clarity",
    readTime: "4 min read",
    publishedAt: "2026-11-15",
    summary:
      "If you have ever spent money clicking 'Boost Post' and received plenty of likes but almost no paying customers, here is the simple reason why—and the calmer way forward.",
    keyTakeaway:
      "Boosting optimizes for quick taps and reactions. Real sales come from clear offers, structured campaigns, and guiding interested buyers into a helpful conversation.",
    sections: [
      {
        heading: "The trap of the blue 'Boost Post' button",
        paragraphs: [
          "Almost every business owner I meet in Colombo—and plenty overseas—starts in the same place. You create a nice post, click the tempting 'Boost Post' button, pick an amount, and wait for customers to arrive.",
          "Two days later, the report looks cheerful: hundreds of likes, a handful of heart emojis, and maybe ten people commenting 'Price?'. Yet at the end of the month, your bank account barely moved.",
        ],
      },
      {
        heading: "Why likes do not equal buying intent",
        paragraphs: [
          "Facebook and Instagram are remarkably good at giving you exactly what you ask for. When you boost a regular post, the system looks for people in your area who love liking, reacting, and tapping on things quickly—not necessarily people who are ready to pull out their wallet and buy.",
          "Worse still, if your post doesn't clearly explain who the product is for, what makes it trustworthy, and what the next step is, even a curious reader will just scroll away.",
        ],
      },
      {
        heading: "Three practical shifts that actually change results",
        paragraphs: [
          "First, speak to one clear customer problem instead of trying to impress everyone. A specific story about how your spice pack saves dinner prep—or how a salon treatment repairs frizz in humid weather—draws the right buyer immediately.",
          "Second, share enough honest context upfront (what's included, rough price range, delivery or booking process) so the people who message you are genuinely interested, not just killing time.",
          "Third, set up campaigns properly inside Meta's full campaign tool with clear inquiry goals rather than hitting Boost on your phone. Even with a modest budget, putting structure behind your message changes who shows up in your inbox.",
        ],
      },
    ],
  },
  {
    slug: "google-vs-meta-vs-linkedin",
    title:
      "Google vs. Meta vs. LinkedIn: Where Should Your Business Spend First?",
    category: "Choosing Your Channel",
    readTime: "5 min read",
    publishedAt: "2026-11-22",
    summary:
      "You do not need to be everywhere at once. Here is a plain-English guide to picking the one platform that matches how your customers naturally buy.",
    keyTakeaway:
      "Start on Google when buyers are already searching for you, Meta when they need to discover you visually, and LinkedIn when you sell to business decision-makers.",
    sections: [
      {
        heading: "Stop trying to copy what bigger companies do",
        paragraphs: [
          "One of the quickest ways to burn a small marketing budget is spreading it thinly across four platforms just because someone told you 'you have to be everywhere.'",
          "Every platform represents a completely different frame of mind. When you match your business to the right frame of mind first, even a sensible budget starts pulling its weight.",
        ],
      },
      {
        heading: "When Google should come first",
        paragraphs: [
          "Choose Google if people already know what they need and type it into a search bar—for example, 'dental clinic in Colombo', 'land for sale in Kandy', 'auto repair near me', or 'accounting firm for small businesses'.",
          "Because these people are actively looking right now, you don't have to convince them they have a problem. You just have to show up clearly, look trustworthy, and make it easy to contact you.",
        ],
      },
      {
        heading: "When Facebook & Instagram (Meta) should come first",
        paragraphs: [
          "Choose Meta when people aren't actively searching for you yet, or when seeing your product visually sparks the desire—like food & pantry products, clothing, skincare, salon transformations, or lifestyle brands.",
          "Here, your job is to pause their scroll with a relatable story, build warmth over a couple of touchpoints, and invite them smoothly to your website or WhatsApp.",
        ],
      },
      {
        heading: "When LinkedIn should come first",
        paragraphs: [
          "Choose LinkedIn when you sell high-value services, B2B products, exports, or consulting to directors, founders, and corporate teams—locally or internationally.",
          "On LinkedIn, your personal voice as a founder plus respectful, well-researched conversations often brings stronger opportunities than ads alone.",
        ],
      },
    ],
  },
  {
    slug: "why-website-and-whatsapp-inquiries-stop-replying",
    title: "5 Simple Reasons Website & WhatsApp Inquiries Stop Replying",
    category: "Customer Journey",
    readTime: "4 min read",
    publishedAt: "2026-12-01",
    summary:
      "Getting someone to message you is only half the work. Look at these five everyday habits that quietly cause warm buyers to go silent.",
    keyTakeaway:
      "Most 'ghosted' inquiries aren't bad leads—they simply ran into slow replies, confusing pricing, or awkward handoffs.",
    sections: [
      {
        heading: "1. Slow first replies while momentum is warm",
        paragraphs: [
          "When someone clicks from an ad or website and sends a WhatsApp message, they are thinking about your business right at that moment. Four hours later, they are back in traffic, in a meeting, or chatting with a competitor who answered in five minutes.",
          "Even a warm, human auto-greeting that sets expectations ('Hi! Thanks for reaching out—Tishan/our team will reply within 15 minutes') keeps the door open.",
        ],
      },
      {
        heading: "2. Replying with a wall of copy-pasted text",
        paragraphs: [
          "Nobody likes receiving a six-paragraph brochure PDF or a robotic block of prices the second they say 'Hi'. Start like a real person: acknowledge what they asked, answer briefly, and ask one simple clarifying question to keep the conversation moving.",
        ],
      },
      {
        heading: "3. Hiding pricing or next steps completely",
        paragraphs: [
          "When businesses say 'DM for details' on everything, people message out of sheer curiosity—and then vanish the moment they hear the price. Sharing realistic price ranges or starting points on your website and ads filters out mismatched browsers and warms up serious buyers.",
        ],
      },
      {
        heading: "4. Sending people to a confusing website page",
        paragraphs: [
          "If someone clicks on a specific service and lands on a crowded homepage where they have to hunt for information, they leave. Every ad or link should land on a clear page that speaks directly to what they clicked for.",
        ],
      },
      {
        heading: "5. Never checking back politely",
        paragraphs: [
          "Often a buyer genuinely got busy after asking a question. A polite, zero-pressure follow-up two days later—'Hi [Name], just checking in to see if you had any questions about what we sent over?'—recovers more sales than almost any new ad campaign.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES_LIST.find((g) => g.slug === slug);
}
