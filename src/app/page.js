import CorporateHomeClient from "@/components/CorporateHomeClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Andes GreenTech | Ciencia aplicada. Productos reales.",
  description:
    "Biomateriales funcionales de origen vegetal para agricultura, viveros, forestal e industria. Creadores de HydraTerra® (Solicitud PCT/CL2023/050098).",
  path: "/",
});

export default function HomePage() {
  return <CorporateHomeClient />;
}
