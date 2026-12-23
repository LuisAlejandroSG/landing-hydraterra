import { companyInfo } from "@/data/landingData";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/gracias", "/api/"],
      },
    ],
    sitemap: `${companyInfo.website}/sitemap.xml`,
    host: companyInfo.website,
  };
}
