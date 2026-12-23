import ServiciosClient from "@/components/ServiciosClient";
import { companyInfo } from "@/data/landingData";
import { buildBreadcrumbJsonLd, buildPageMetadata, JsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Servicios",
  description:
    "Consultoría científico-tecnológica, laboratorio de ensayos, I+D aplicada y capacitación técnica en biomateriales funcionales biodegradables.",
  path: "/servicios",
});

const serviciosJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Servicios", path: "/servicios" },
    ]),
    {
      "@type": "Service",
      serviceType: "Consultoría e I+D en Biomateriales Funcionales Biodegradables",
      provider: { "@id": `${companyInfo.website}/#organization` },
      areaServed: { "@type": "Country", name: "Chile" },
      description:
        "Desarrollo a medida de biopolímeros, formulación y caracterización en laboratorio, ensayos agronómicos/industriales y capacitación técnica.",
      url: `${companyInfo.website}/servicios`,
    },
  ],
};

export default function ServiciosPage() {
  return (
    <>
      <JsonLd data={serviciosJsonLd} />
      <ServiciosClient />
    </>
  );
}
