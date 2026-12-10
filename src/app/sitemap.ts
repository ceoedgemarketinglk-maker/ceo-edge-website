import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  "",
  "/solutions/customer-journey-strategy",
  "/solutions/google-growth",
  "/solutions/meta-growth",
  "/solutions/linkedin-b2b",
  "/stories",
  "/about",
  "/guides",
  "/guides/why-boosting-facebook-posts-rarely-brings-sales",
  "/guides/google-vs-meta-vs-linkedin",
  "/guides/why-website-and-whatsapp-inquiries-stop-replying",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${SITE_URL}${route === "" ? "/" : `${route}/`}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/solutions/") ? 0.9 : 0.8,
  }));
}
