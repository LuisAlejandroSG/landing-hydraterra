import ContactoClient from "@/components/ContactoClient";
import { companyInfo } from "@/data/landingData";
import { buildBreadcrumbJsonLd, buildPageMetadata, JsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contacto",
  description:
    "Ponte en contacto con el equipo técnico de Andes GreenTech en Concepción para cotizar HydraTerra®, BioShield o consultoría en biomateriales.",
  path: "/contacto",
});

const contactoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Contacto", path: "/contacto" },
    ]),
    {
      "@type": "ContactPage",
      url: `${companyInfo.website}/contacto`,
      name: "Contacto | Andes GreenTech",
      description:
        "Canales oficiales de contacto técnico y comercial de Andes GreenTech SpA en Concepción, Región del Biobío, Chile.",
      mainEntity: { "@id": `${companyInfo.website}/#organization` },
    },
  ],
};

export default function ContactoPage() {
  return (
    <>
      <JsonLd data={contactoJsonLd} />
      <ContactoClient />
    </>
  );
}
