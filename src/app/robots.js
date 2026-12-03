import { companyInfo } from "@/data/landingData";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/gracias"],
    },
    sitemap: `${companyInfo.website}/sitemap.xml`,
  };
}
