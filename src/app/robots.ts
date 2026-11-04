import { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/company";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = COMPANY_INFO.contact.websiteUrl.replace(/\/+$/, "");

  const aiAndSearchBots = [
    "*",
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Applebot-Extended",
  ];

  return {
    rules: aiAndSearchBots.map((bot) => ({
      userAgent: bot,
      allow: "/",
      disallow: ["/api/"],
    })),
    sitemap: baseUrl + "/sitemap.xml",
    host: COMPANY_INFO.contact.domain,
  };
}
