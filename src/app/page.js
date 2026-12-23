import CorporateHomeClient from "@/components/CorporateHomeClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Andes GreenTech | Ciencia aplicada. Productos reales.",
  description:
    "Biomateriales funcionales biodegradables para aplicaciones industriales, agricultura, viveros, forestal e investigación. Creadores de HydraTerra® (Patente PCT/CL2023/050098).",
  path: "/",
});

export default function HomePage() {
  return <CorporateHomeClient />;
}
