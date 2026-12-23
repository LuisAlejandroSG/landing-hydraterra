import NosotrosClient from "@/components/NosotrosClient";
import { companyInfo } from "@/data/landingData";
import { buildBreadcrumbJsonLd, buildPageMetadata, JsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Nosotros",
  description:
    "Empresa chilena de base científico-tecnológica en Concepción dedicada al diseño, desarrollo y fabricación de biomateriales funcionales biodegradables.",
  path: "/nosotros",
});

const nosotrosJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Nosotros", path: "/nosotros" },
    ]),
    {
      "@type": "AboutPage",
      url: `${companyInfo.website}/nosotros`,
      name: "Nosotros | Andes GreenTech",
      description:
        "Historia, equipo científico y propósito de Andes GreenTech SpA en Concepción, Chile.",
      mainEntity: { "@id": `${companyInfo.website}/#organization` },
    },
  ],
};

export default function NosotrosPage() {
  return (
    <>
      <JsonLd data={nosotrosJsonLd} />
      <NosotrosClient />
    </>
  );
}
