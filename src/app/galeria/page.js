import GaleriaClient from "@/components/GaleriaClient";
import { companyInfo } from "@/data/landingData";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  HYDRATERRA_OG_IMAGE,
  JsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Galería Visual — Fotos, Videos y Material Oficial",
  description:
    "Explora nuestra galería interactiva con fotografías reales de laboratorio, modo de uso, reels de campaña, etiquetas oficiales y fichas técnicas de HydraTerra® y BioShield.",
  path: "/galeria",
  ogImage: HYDRATERRA_OG_IMAGE,
});

const galeriaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Galería", path: "/galeria" },
    ]),
    {
      "@type": "ImageGallery",
      url: `${companyInfo.website}/galeria`,
      name: "Galería Oficial Andes GreenTech e HydraTerra®",
      description:
        "Fotografías reales de ensayos en terreno, laboratorio de biopolímeros en Concepción, reels demostrativos y documentación técnica descargable.",
      publisher: { "@id": `${companyInfo.website}/#organization` },
    },
  ],
};

export default function GaleriaPage() {
  return (
    <>
      <JsonLd data={galeriaJsonLd} />
      <GaleriaClient />
    </>
  );
}
