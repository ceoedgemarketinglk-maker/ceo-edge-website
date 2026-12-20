import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/config/site";

const OG_IMAGE_URL = `${SITE_URL}/images/og-cover.jpg`;
const LOGO_IMAGE_URL = `${SITE_URL}/images/ceo-edge-logo.png`;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataOptions): Metadata {
  const normalizedPath =
    path === "/" ? "/" : `/${path.replace(/^\/|\/$/g, "")}/`;
  const url = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.brandName,
      locale: "en_GB",
      type,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.founderName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function getOrganizationAndPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_CONFIG.brandName,
        url: `${SITE_URL}/`,
        logo: LOGO_IMAGE_URL,
        image: OG_IMAGE_URL,
        description: SITE_CONFIG.description,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneDisplay,
        areaServed: [
          {
            "@type": "Country",
            name: "Sri Lanka",
          },
          {
            "@type": "Place",
            name: "Worldwide",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Colombo",
          addressCountry: "LK",
        },
        founder: {
          "@id": `${SITE_URL}/#founder`,
        },
        sameAs: [SITE_CONFIG.linkedinUrl],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: SITE_CONFIG.founderName,
        jobTitle: SITE_CONFIG.founderTitle,
        description:
          "Founder & Lead Strategist at CEO Edge Marketing. MBA (University of Colombo), BSc Marketing (Sp., USJ), CIM, SLIM.",
        url: `${SITE_URL}/about/`,
        email: SITE_CONFIG.email,
        sameAs: [SITE_CONFIG.linkedinUrl],
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getArticleJsonLd(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
}) {
  const url = `${SITE_URL}/guides/${article.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: OG_IMAGE_URL,
    datePublished: article.publishedAt,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.founderName,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: LOGO_IMAGE_URL,
      },
    },
  };
}
