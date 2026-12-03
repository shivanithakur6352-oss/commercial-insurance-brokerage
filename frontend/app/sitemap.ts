import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://commercial-insurance-brokerage.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/insurance/directors-officers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/insurance/cyber-liability`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/insurance/key-person`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/resources`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
