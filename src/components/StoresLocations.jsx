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
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EAF4EC] scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10 space-y-2"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6332]">
          Canales y Cobertura
        </p>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#2F742C] leading-tight">
          Dónde nos encuentras
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {CHANNELS.map((item) => (
          <div
            key={item.name}
            className="interactive-card group bg-white rounded-lg overflow-hidden shadow-sm border border-[#DDE5DF] flex flex-col"
          >
            <div className="h-36 w-full overflow-hidden bg-[#F7F9F7]">
              <img
                src={item.img}
                width={600}
                height={800}
                decoding="async"
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-4.5 text-center space-y-1">
              <h3 className="font-display font-bold text-sm sm:text-base text-[#2F742C]">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#425247]">{item.region}</p>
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
