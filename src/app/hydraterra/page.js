import HydraTerraClient from "@/components/HydraTerraClient";

export const metadata = {
  title: "HydraTerra® — Retenedor de Agua Biodegradable",
  description:
    "HydraTerra® (250 g, hasta 300× absorción, estabilidad hídrica hasta ~30 días). 100% biodegradable de origen vegetal, sin microplásticos. Patente PCT/CL2023/050098.",
  alternates: {
    canonical: "/hydraterra",
  },
  openGraph: {
    title: "HydraTerra® | Retenedor de Humedad Vegetal — Andes GreenTech",
    description:
      "Absorbe hasta 300× su peso en agua, reduce el estrés hídrico y se biodegrada 100% como materia orgánica. Calcula tu dosis oficial y descarga la Ficha Técnica v2.0.",
    url: "/hydraterra",
  },
};

export default function HydraTerraPage() {
  return <HydraTerraClient />;
}
