import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { companyInfo } from "@/data/landingData";

const afterFont = localFont({
  src: "../../public/fonts/After-Regular.ttf",
  variable: "--font-after",
  display: "swap",
});

const poppinsFont = localFont({
  src: "../../public/fonts/Poppins-Regular.ttf",
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(companyInfo.website),
  title: {
    default: "Andes GreenTech | Biomateriales Funcionales & HydraTerra®",
    template: "%s | Andes GreenTech",
  },
  description:
    "Biomateriales funcionales biodegradables de origen vegetal para agricultura, viveros, forestal e industria. Creadores de HydraTerra® (Patente PCT/CL2023/050098).",
  keywords: [
    "Andes GreenTech",
    "HydraTerra",
    "retenedor de agua biodegradable",
    "hidrogel vegetal",
    "biopolímeros",
    "agricultura sustentable Chile",
  ],
  openGraph: {
    title: "Andes GreenTech | Ciencia aplicada. Productos reales.",
    description:
      "Biomateriales superabsorbentes 100% biodegradables de origen vegetal. HydraTerra® desarrollado en Concepción, Chile.",
    type: "website",
    locale: "es_CL",
    url: companyInfo.website,
    siteName: companyInfo.brand,
    images: [
      {
        url: "/images/logo-andesgt.png",
        alt: "Andes GreenTech SpA",
      },
    ],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: companyInfo.name,
  alternateName: companyInfo.brand,
  url: companyInfo.website,
  logo: `${companyInfo.website}/images/logo-andesgt.png`,
  description:
    "Empresa chilena de base científico-tecnológica dedicada al diseño y fabricación de biomateriales funcionales biodegradables.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Colo Colo 222 Of. 205",
    addressLocality: "Concepción",
    addressRegion: "Región del Biobío",
    addressCountry: "CL",
  },
  sameAs: [companyInfo.linkedinUrl, companyInfo.instagramUrl],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Sales",
    telephone: "+56-9-7861-0220",
    email: companyInfo.email,
    areaServed: "CL",
    availableLanguage: "Spanish",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${afterFont.variable} ${poppinsFont.variable}`}>
      <body className="antialiased selection:bg-hydra-green selection:text-white bg-hydra-bg text-hydra-tealText overflow-x-hidden font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <div className="min-h-screen flex flex-col bg-[#E8F3F8] text-[#2C5E4F] overflow-x-hidden selection:bg-[#58A646] selection:text-white">
            {/* Skip link for keyboard and assistive technology users */}
            <a
              href="#contenido-principal"
              className="visually-hidden fixed top-3 left-3 z-[100] bg-[#154726] text-white font-bold text-sm px-4 py-2.5 rounded-sm shadow-md"
            >
              Saltar al contenido principal
            </a>

            <Navbar />

            <div className="flex-1">{children}</div>

            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
