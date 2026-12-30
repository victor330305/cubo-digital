'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function ProductPresentation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="producto" className="py-16 md:py-32 bg-white overflow-hidden" ref={ref}>
      <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-20"
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-8 leading-tight">
            NO ES SOLO UN
            <br />
            TEMPORIZADOR.
          </h2>
          <p className="text-base md:text-2xl text-gray-secondary max-w-2xl">
            Es una herramienta diseñada para ayudarte a organizar tus actividades
            y aprovechar mejor cada minuto.
          </p>
        </motion.div>

        {/* Mobile: una imagen grande + segunda imagen */}
        {/* Desktop: grid 2 columnas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Imagen principal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:row-span-2"
          >
            <div className="relative aspect-square bg-gray-light rounded-lg overflow-hidden group">
              <Image
                src="/images/fernte.webp"
                alt="Temporizador CUBO - Vista frontal"
                fill
                className="object-contain p-6 md:p-8 group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Imagen 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative aspect-square rounded-lg overflow-hidden group"
          >
            <Image
              src="/images/D_NQ_NP_2X_841102-MLA114871165026_082026-F.webp"
              alt="Modo gravedad y manual"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black-deep/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-xs tracking-widest uppercase text-white/60 mb-1">Dos modos</p>
              <p className="text-base md:text-lg font-bold">Gravedad · Manual</p>
            </div>
          </motion.div>

          {/* Imagen 3 — solo desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative aspect-square rounded-lg overflow-hidden group hidden md:block"
          >
            <Image
              src="/images/D_NQ_NP_2X_666249-MLA116247048629_082026-F.webp"
              alt="Múltiples usos"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black-deep/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-xs tracking-widest uppercase text-white/60 mb-1">Versátil</p>
              <p className="text-lg font-bold">Un cubo, mil usos</p>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-12 mt-12 md:mt-20 pt-10 md:pt-16 border-t border-gray-dark/10"
        >
          {[
            { n: "01", title: "MINIMALISTA", text: "Diseño compacto de 44 × 44 × 46 mm que se integra en cualquier espacio sin ocupar lugar." },
            { n: "02", title: "INTELIGENTE", text: "Sensor de gravedad que detecta la orientación del cubo para activar el tiempo automáticamente." },
            { n: "03", title: "VERSÁTIL", text: "Modos de uso para estudio, trabajo, cocina, ejercicio, meditación y más." },
          ].map((f) => (
            <div key={f.n}>
              <div className="text-xs tracking-widest uppercase text-gray-secondary mb-2">{f.n}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-secondary leading-relaxed text-sm md:text-base">{f.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
