import ContactoClient from "@/components/ContactoClient";

export const metadata = {
  title: "Contacto",
  description:
    "Ponte en contacto con el equipo técnico de Andes GreenTech en Concepción para cotizar HydraTerra® o consultoría en biomateriales.",
  alternates: {
    canonical: "/contacto",
  },
};

export default function ContactoPage() {
  return <ContactoClient />;
}
