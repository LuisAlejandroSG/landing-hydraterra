import CorporateHomeClient from "@/components/CorporateHomeClient";

export const metadata = {
  title: "Andes GreenTech | Ciencia aplicada. Productos reales.",
  description:
    "Biomateriales funcionales biodegradables para aplicaciones industriales, agricultura, viveros, forestal e investigación. Creadores de HydraTerra® (Patente PCT/CL2023/050098).",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <CorporateHomeClient />;
}
