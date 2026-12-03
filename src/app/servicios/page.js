import ServiciosClient from "@/components/ServiciosClient";

export const metadata = {
  title: "Servicios",
  description:
    "Consultoría científico-tecnológica, laboratorio de ensayos, I+D aplicada y capacitación técnica en biomateriales funcionales biodegradables.",
  alternates: {
    canonical: "/servicios",
  },
};

export default function ServiciosPage() {
  return <ServiciosClient />;
}
