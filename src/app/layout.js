import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatAssistantWidget from "@/components/ChatAssistantWidget";
import InteractiveFeedbackLayer from "@/components/InteractiveFeedbackLayer";
import MotionProvider from "@/components/MotionProvider";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import { companyInfo } from "@/data/landingData";
import { DEFAULT_OG_IMAGE, JsonLd } from "@/lib/seo";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-sans",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-sans",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2F742C",
  colorScheme: "light",
};

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "";
const bingVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || "";
const facebookVerification =
  process.env.NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION?.trim() || "";

const verificationOther = {
  ...(bingVerification ? { "msvalidate.01": bingVerification } : {}),
  ...(facebookVerification
    ? { "facebook-domain-verification": facebookVerification }
    : {}),
};

const verificationMetadata =
  googleVerification || Object.keys(verificationOther).length > 0
    ? {
        ...(googleVerification ? { google: googleVerification } : {}),
        ...(Object.keys(verificationOther).length > 0
          ? { other: verificationOther }
          : {}),
      }
    : undefined;

export const metadata = {
  metadataBase: new URL(companyInfo.website),
  ...(verificationMetadata ? { verification: verificationMetadata } : {}),
  applicationName: companyInfo.brand,
  title: {
    default: "Andes GreenTech | Biomateriales Funcionales & HydraTerra®",
    template: "%s | Andes GreenTech",
  },
  description:
    "Biomateriales funcionales de origen vegetal para agricultura, viveros, forestal e industria. Creadores de HydraTerra® (Solicitud PCT/CL2023/050098).",
  authors: [{ name: companyInfo.name, url: companyInfo.website }],
  creator: companyInfo.name,
  publisher: companyInfo.name,
  category: "Biotechnology & Sustainable Agriculture",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Andes GreenTech",
    "HydraTerra",
    "HydraTerra BioShield",
    "retenedor de agua biodegradable",
    "hidrogel vegetal Chile",
    "biopolímeros agrícolas",
    "agricultura sustentable Chile",
    "estrés hídrico cultivos",
    "biomateriales funcionales Concepción",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Andes GreenTech | Ciencia aplicada. Productos reales.",
    description:
      "Biomateriales superabsorbentes 100% biodegradables de origen vegetal. HydraTerra® desarrollado en Concepción, Chile.",
    type: "website",
    locale: "es_CL",
    url: companyInfo.website,
    siteName: companyInfo.brand,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andes GreenTech | Ciencia aplicada. Productos reales.",
    description:
      "Biomateriales superabsorbentes 100% biodegradables de origen vegetal. HydraTerra® y BioShield desarrollados en Chile.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${companyInfo.website}/#organization`,
      name: companyInfo.name,
      alternateName: companyInfo.brand,
      url: companyInfo.website,
      logo: {
        "@type": "ImageObject",
        url: `${companyInfo.website}/images/logo-andesgt.png`,
        width: 560,
        height: 204,
      },
      image: `${companyInfo.website}${DEFAULT_OG_IMAGE.url}`,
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
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+56-9-7861-0220",
          email: companyInfo.email,
          areaServed: "CL",
          availableLanguage: ["es"],
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${companyInfo.website}/#localbusiness`,
      name: companyInfo.name,
      url: companyInfo.website,
      image: `${companyInfo.website}${DEFAULT_OG_IMAGE.url}`,
      telephone: "+56-9-7861-0220",
      email: companyInfo.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Colo Colo 222 Of. 205",
        addressLocality: "Concepción",
        addressRegion: "Región del Biobío",
        addressCountry: "CL",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      parentOrganization: {
        "@id": `${companyInfo.website}/#organization`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${companyInfo.website}/#website`,
      url: companyInfo.website,
      name: companyInfo.brand,
      description:
        "Sitio oficial de Andes GreenTech SpA y HydraTerra® — biomateriales funcionales 100% biodegradables.",
      inLanguage: "es-CL",
      publisher: {
        "@id": `${companyInfo.website}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="antialiased selection:bg-[#1F6332] selection:text-white bg-white text-[#111F17] overflow-x-clip font-sans">
        <JsonLd data={siteGraphJsonLd} />
        <MotionProvider>
          <div className="min-h-screen flex flex-col bg-white text-[#111F17] overflow-x-clip selection:bg-[#1F6332] selection:text-white">
            {/* Skip link for keyboard and assistive technology users */}
            <a
              href="#contenido-principal"
              className="visually-hidden fixed top-3 left-3 z-[100] bg-[#2F742C] text-white font-semibold text-sm px-4 py-2.5 rounded-md shadow-md"
            >
              Saltar al contenido principal
            </a>

            <Navbar />

            <div className="flex-1">{children}</div>

            <Footer />
            <ChatAssistantWidget />
            <InteractiveFeedbackLayer />
          </div>
        </MotionProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
