"use client";

import { motion } from "framer-motion";
import { IconFilePdf } from "@/components/BrandIcons";

export default function TechDocs({ onOpenModal }) {
  const docs = [
    {
      id: "ficha-agricola",
      title: "Ficha Técnica\nHydraTerra® 250 g",
      pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
      items: [
        "Composición 99,2% polisacáridos vegetales",
        "Absorción hasta 300× · pH 5,79",
        "Tabla oficial de dosis por cultivo",
      ],
    },
    {
      id: "ficha-viveros",
      title: "Guía Agro,\nViveros y Forestal",
      pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
      items: [
        "Viveros: 5 – 10 g/L sustrato",
        "Frutales: 30 – 150 g/planta",
        "Forestal: 1 – 2 g/planta · Extensivos: 20–40 kg/ha",
      ],
    },
    {
      id: "ficha-jardin",
      title: "Guía de Dosis\nMacetas y Césped",
      pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
      items: [
        "Maceteros: 2 – 10 g/macetero",
        "Césped y áreas verdes: 30 – 50 g/m²",
        "Pre-hidratación 1 g / 300 mL",
      ],
    },
    {
      id: "flyer",
      title: "Resumen Técnico\nPatente PCT",
      pdfUrl: "/docs/Ficha-Tecnica-HydraTerra.pdf",
      subtitle:
        "Propiedad intelectual PCT/CL2023/050098, análisis de metales pesados y clasificación no peligrosa.",
    },
  ];

  return (
    <section
      id="documentacion"
      className="py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-[#2C5E4F]/20 pt-8 mb-8"
      >
        <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#2C5E4F] leading-tight mb-3">
          Documentación
          <br />
          Técnica Oficial.
        </h2>
        <p className="text-sm sm:text-base font-semibold text-[#154726] max-w-xl mx-auto leading-relaxed">
          Descarga directamente las Fichas Técnicas Oficiales v2.0 (Mayo 2026) con especificaciones físico-químicas y dosis verificadas.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        {docs.map((doc, idx) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="bg-[#58A646] rounded-3xl p-5 flex flex-col justify-between text-white shadow-lg min-h-[280px]"
          >
            <div>
              <div className="w-10 h-10 rounded-sm bg-white/20 text-white flex items-center justify-center mx-auto mb-3">
                <IconFilePdf className="w-5 h-5" />
              </div>

              <h3 className="text-center font-bold text-sm sm:text-base leading-snug mb-3 whitespace-pre-line">
                {doc.title}
              </h3>

              {doc.items && (
                <ul className="space-y-2 text-xs sm:text-[13px] text-white/95 mb-4">
                  {doc.items.map((it, i) => (
                    <li
                      key={i}
                      className="border-b border-white/25 pb-1 flex items-start gap-1.5"
                    >
                      <span className="text-[#D4A843] font-bold">•</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              )}

              {doc.subtitle && (
                <p className="text-center text-xs sm:text-[13px] text-white/90 mt-3 leading-relaxed mb-4">
                  {doc.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={doc.pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#DDA83F] hover:bg-[#C89D3C] text-[#154726] font-extrabold text-xs py-2.5 px-2.5 min-h-10 rounded-full text-center transition-colors flex items-center justify-center"
              >
                Descargar PDF
                <span className="visually-hidden">
                  {" "}
                  {doc.title.replace("\n", " ")}
                </span>
              </a>
              <button
                type="button"
                onClick={() => onOpenModal && onOpenModal("doc", doc.id)}
                className="flex-1 bg-[#154726] hover:bg-[#1e5c33] text-white font-bold text-xs py-2.5 px-2.5 min-h-10 rounded-full text-center transition-colors cursor-pointer"
              >
                Resumen
                <span className="visually-hidden">
                  {" "}
                  {doc.title.replace("\n", " ")}
                </span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
