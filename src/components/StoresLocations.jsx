"use client";

import { motion } from "framer-motion";
import { DistributorsPoster } from "@/components/OrganicWaves";

const CHANNELS = [
  {
    name: "Viveros & Garden Centers",
    region: "Alianzas y puntos de venta en Chile",
    img: "/images/vivero-distribuidores.jpg",
  },
  {
    name: "Distribución Agrícola",
    region: "Formatos para proyectos y cultivos",
    img: "/images/uso-agricola.jpg",
  },
  {
    name: "Proyectos Forestales",
    region: "Atención desde Concepción al sur y centro",
    img: "/images/uso-forestal.jpg",
  },
  {
    name: "Despacho a Todo Chile",
    region: "Pedidos directos vía WhatsApp y web",
    img: "/media/photos/uso-doypack-250g-jardin.webp",
  },
];

export default function StoresLocations() {
  return (
    <section
      id="distribuidores"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#ECF5E8] scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <span className="inline-block bg-[#58A646] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
          Canales y Cobertura
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#154726] leading-tight">
          Dónde nos encuentras
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {CHANNELS.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-3xl overflow-hidden shadow-md border-2 border-white hover:border-[#58A646] transition-all flex flex-col"
          >
            <div className="h-36 w-full overflow-hidden">
              <img
                src={item.img}
                width={600}
                height={800}
                decoding="async"
                alt={item.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="font-sans font-extrabold text-sm text-[#154726] mb-1">
                {item.name}
              </h3>
              <p className="text-xs text-[#2C5E4F]">{item.region}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Afiche Oficial Distribuidores (Ref 4) */}
      <DistributorsPoster />
      </div>
    </section>
  );
}
