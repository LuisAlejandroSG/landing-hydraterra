import HydraTerraClient from "@/components/HydraTerraClient";
import { companyInfo, officialProducts } from "@/data/landingData";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  HYDRATERRA_OG_IMAGE,
  JsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "HydraTerra® — Retenedor de Agua Biodegradable",
  description:
    "HydraTerra® (250 g, hasta 300× absorción, hasta ~30 días entre riegos) y BioShield (hasta ~70 días de persistencia). Origen vegetal, sin microplásticos. Solicitud PCT/CL2023/050098.",
  path: "/hydraterra",
  ogTitle: "HydraTerra® | Retenedor de Humedad Vegetal — Andes GreenTech",
  ogDescription:
    "Absorbe hasta 300× su peso en agua, reduce el estrés hídrico y se biodegrada 100% como materia orgánica. Calcula tu dosis oficial y descarga la Ficha Técnica v2.0.",
  ogImage: HYDRATERRA_OG_IMAGE,
  keywords: [
    "HydraTerra",
    "HydraTerra 250 g",
    "HydraTerra BioShield",
    "hidrogel biodegradable",
    "retenedor de agua plantas",
    "retenedor de humedad agrícola",
    "ISO 20200",
    "OECD 208",
  ],
});

const hydraterraJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "HydraTerra®", path: "/hydraterra" },
    ]),
    {
      "@type": "Product",
      "@id": `${companyInfo.website}/hydraterra#product-hydraterra`,
      name: officialProducts.hydraterra.name,
      description:
        "Retenedor de agua superabsorbente de origen vegetal (99,2% polisacáridos vegetales). Absorbe hasta 300× su peso en agua, formato Doypack Kraft 250 g, libre de acrilatos y microplásticos. Solicitud PCT/CL2023/050098.",
      sku: "HYDRATERRA-250G",
      category: officialProducts.hydraterra.category,
      image: [
        `${companyInfo.website}${officialProducts.hydraterra.lifestyleImage}`,
        `${companyInfo.website}${officialProducts.hydraterra.image}`,
      ],
      brand: {
        "@type": "Brand",
        name: companyInfo.brand,
      },
      manufacturer: {
        "@id": `${companyInfo.website}/#organization`,
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Capacidad de absorción", value: "Hasta 300× p/p" },
        { "@type": "PropertyValue", name: "Persistencia hídrica", value: "Hasta ~30 días" },
        { "@type": "PropertyValue", name: "Desintegración en compostaje", value: "Ensayado según ISO 20200 (100% en compostaje)" },
        { "@type": "PropertyValue", name: "Fitotoxicidad en plantas", value: "Ensayado según OECD 208 (sin fitotoxicidad)" },
        { "@type": "PropertyValue", name: "pH (1% p/v)", value: "5,79 (ligeramente ácido)" },
        { "@type": "PropertyValue", name: "Solicitud de patente", value: officialProducts.hydraterra.patent },
      ],
    },
    {
      "@type": "Product",
      "@id": `${companyInfo.website}/hydraterra#product-bioshield`,
      name: officialProducts.bioshield.name,
      description:
        "Modulador vegetal del estrés hídrico y salino de larga persistencia (hasta ~70 días) con 65,5% complejos polifenólicos bioestimulantes. Compatible con fertirriego y drench.",
      sku: "HYDRATERRA-BIOSHIELD-250G",
      category: officialProducts.bioshield.category,
      image: [`${companyInfo.website}${officialProducts.bioshield.image}`],
      brand: {
        "@type": "Brand",
        name: companyInfo.brand,
      },
      manufacturer: {
        "@id": `${companyInfo.website}/#organization`,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${companyInfo.website}/hydraterra#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿HydraTerra® reemplaza el riego habitual de las plantas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. HydraTerra® complementa y optimiza el manejo del riego: captura el agua que normalmente se perdería por drenaje rápido o evaporación, la retiene junto a las raíces y la libera gradualmente. Esto permite espaciar la frecuencia de riego y proteger la planta frente a olas de calor.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuál es la diferencia entre HydraTerra® 250 g y HydraTerra® BioShield?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HydraTerra® (formato único Doypack Kraft de 250 g) está formulado con 99,2% polisacáridos vegetales, absorbe hasta 300× su peso y mantiene humedad útil hasta ~30 días. BioShield incorpora 65,5% complejos polifenólicos bioestimulantes, extiende la persistencia hasta ~70 días, modula el estrés salino y es apto para fertirriego.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué respaldo ambiental y de seguridad tiene el producto?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Está libre de acrilatos y microplásticos derivados del petróleo. Fue ensayado en la UDT–UdeC según ISO 20200 (100% de desintegración en compostaje de laboratorio) y OECD 208 (sin fitotoxicidad en plantas), cumple límites de metales pesados (Res. SAC 551/2005), está clasificado como no peligroso (DS 57/2019 / NCh 2245) y tiene pH 5,79 (ligeramente ácido).",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo se aplica en macetas ya plantadas versus en trasplante o vivero?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "En trasplante mezcla 5 g por litro de sustrato (o 1 cucharadita de 2–5 g por macetero) en la zona radicular y riega abundantemente. En macetas ya establecidas haz 3–4 pequeños orificios hacia las raíces, aplica el producto, cubre con tierra y riega.",
          },
        },
        {
          "@type": "Question",
          name: "¿Se puede aplicar pre-hidratado o en sistemas de riego tecnificado?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Para pre-hidratación prepara una dispersión al 1% p/v (10 g por litro de agua limpia) y utilízala dentro de las 24 horas siguientes. Para riego tecnificado o fertirriego recomendamos nuestra línea profesional HydraTerra® BioShield.",
          },
        },
      ],
    },
  ],
};

export default function HydraTerraPage() {
  return (
    <>
      <JsonLd data={hydraterraJsonLd} />
      <HydraTerraClient />
    </>
  );
}
