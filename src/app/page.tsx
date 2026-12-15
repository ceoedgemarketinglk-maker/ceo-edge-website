import type { Metadata } from "next";
import { ArrowRight, ChevronDown } from "lucide-react";
import FounderPortrait from "@/components/FounderPortrait";
import CustomerCheck from "@/components/CustomerCheck";
import InquirySection from "@/components/InquirySection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "CEO Edge Marketing | Marketing Strategy with Tishan Samaranayake",
  description:
    "Find out why customers hesitate and what to improve in your ads, website and follow-up. Talk to Tishan Samaranayake at CEO Edge Marketing.",
  path: "/",
});

const HOW_I_WORK_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Find out what customers need and why they choose you.",
  },
  {
    step: "02",
    title: "Attract",
    description: "Reach the right people when your offer is relevant to them.",
  },
  {
    step: "03",
    title: "Convert",
    description: "Make it easy to ask a question, request a quote or book.",
  },
  {
    step: "04",
    title: "Improve",
    description:
      "See which enquiries turn into paid work and use that to guide your next move.",
  },
];

const SOLUTIONS_CARDS = [
  {
    title: "Customer Journey Strategy",
    description:
      "Find out why people hesitate and decide what to change first in your offer, website or follow-up.",
    technicalLine: "Customer research · Positioning · Marketing strategy",
    href: "/solutions/customer-journey-strategy/",
  },
  {
    title: "Google Growth",
    description:
      "Help people find your business when they search for the products or services you offer.",
    technicalLine: "Google Ads · SEO · Conversion tracking",
    href: "/solutions/google-growth/",
  },
  {
    title: "Meta Growth",
    description:
      "Show people how your product or service fits their lives and give them a reason to come back.",
    technicalLine: "Facebook Ads · Instagram Ads · Retargeting",
    href: "/solutions/meta-growth/",
  },
  {
    title: "LinkedIn B2B",
    description:
      "Build credibility with the people who research, recommend and approve purchases for their business.",
    technicalLine: "LinkedIn Ads · B2B lead generation · Personal branding",
    href: "/solutions/linkedin-b2b/",
  },
];

const CLIENT_STORY_PROMPTS = [
  {
    client: "Salon Rich",
    question:
      "What does someone need to know between asking for a price and booking a salon appointment?",
  },
  {
    client: "Aparakka Products",
    question:
      "How do you help a family choose the right pack and place their first order through WhatsApp?",
  },
  {
    client: "Matha Land Solutions",
    question:
      "What would a buyer want to know about a property before arranging a site visit?",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 01 · HERO */}
      <section className="bg-[#FFFFFF] pb
