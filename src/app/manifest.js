import { companyInfo } from "@/data/landingData";

export default function manifest() {
  return {
    name: `${companyInfo.brand} | Biomateriales Funcionales & HydraTerra®`,
    short_name: companyInfo.brand,
    description:
      "Biomateriales funcionales biodegradables de origen vegetal para agricultura, viveros, forestal e industria.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#154726",
    lang: "es-CL",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
