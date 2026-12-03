import NosotrosClient from "@/components/NosotrosClient";

export const metadata = {
  title: "Nosotros",
  description:
    "Empresa chilena de base científico-tecnológica en Concepción dedicada al diseño, desarrollo y fabricación de biomateriales funcionales biodegradables.",
  alternates: {
    canonical: "/nosotros",
  },
};

export default function NosotrosPage() {
  return <NosotrosClient />;
}
