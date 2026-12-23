import { companyInfo } from "@/data/landingData";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-andesgreentech.jpg",
  width: 1200,
  height: 630,
  alt: "Andes GreenTech — Biomateriales Funcionales Biodegradables e HydraTerra®",
};

export const HYDRATERRA_OG_IMAGE = {
  url: "/images/og-hydraterra.jpg",
  width: 1200,
  height: 630,
  alt: "HydraTerra® 250 g — Retenedor de Agua 100% Biodegradable de Origen Vegetal",
};

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${companyInfo.website}${item.path}`,
    })),
  };
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  keywords,
  noindex = false,
}) {
  const fullTitle = absoluteTitle || `${title} | ${companyInfo.brand}`;
  const canonicalUrl = `${companyInfo.website}${path}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
      languages: {
        "es-CL": path,
      },
    },
    ...(noindex
      ? {
          robots: {
            index: false,
            follow: false,
            nocache: true,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {}),
    openGraph: {
      title: ogTitle || fullTitle,
      description: ogDescription || description,
      url: canonicalUrl,
      siteName: companyInfo.brand,
      locale: "es_CL",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || fullTitle,
      description: ogDescription || description,
      images: [ogImage.url],
    },
  };
}
