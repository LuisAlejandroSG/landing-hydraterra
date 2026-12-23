import { companyInfo } from "@/data/landingData";

export default function sitemap() {
  const baseUrl = companyInfo.website;
  const lastModified = new Date("2026-12-21");

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/images/og-andesgreentech.jpg`,
        `${baseUrl}/media/photos/uso-doypack-250g-jardin.webp`,
      ],
    },
    {
      url: `${baseUrl}/hydraterra`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/images/og-hydraterra.jpg`,
        `${baseUrl}/media/photos/udec-manos-frutilla-flor-horizontal.webp`,
        `${baseUrl}/images/pack-hydraterra-250g.jpg`,
        `${baseUrl}/images/pack-bioshield-4kg.jpg`,
      ],
    },
    {
      url: `${baseUrl}/galeria`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${baseUrl}/media/photos/uso-cenital-macetas.webp`,
        `${baseUrl}/media/photos/campo-plantador-mecanizado-forestal.webp`,
        `${baseUrl}/media/photos/vivero-riego-tecnificado-plantines.webp`,
      ],
    },
    {
      url: `${baseUrl}/nosotros`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${baseUrl}/media/photos/udec-investigadora-pesaje-analitico.webp`,
        `${baseUrl}/media/photos/udec-cientifico-formulacion-reactor.webp`,
      ],
    },
    {
      url: `${baseUrl}/servicios`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${baseUrl}/media/photos/lab-investigacion-meson.webp`],
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
