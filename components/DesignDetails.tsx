'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function DesignDetails() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 md:py-32 bg-gray-light overflow-hidden" ref={ref}>
      <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-20"
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-3">
            DISEÑADO PARA
            <br />
            DESTACAR.
          </h2>
          <p className="text-sm md:text-xl text-gray-secondary max-w-2xl">
            Cada detalle pensado. Cada milímetro justificado.
          </p>
        </motion.div>

        {/* Mobile: columna única. Desktop: 2 col */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* Imagen dimensiones */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-square rounded-lg overflow-hidden group"
          >
            <Image
              src="/images/D_NQ_NP_2X_613629-MLA117544248269_092026-F.webp"
              alt="Dimensiones 44x44x46mm"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black-deep/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-xs tracking-widest uppercase text-white/60 mb-1">Dimensiones</p>
              <p className="text-xl md:text-2xl font-bold">44 × 44 × 46 mm</p>
            </div>
          </motion.div>

          {/* Columna de 2 imágenes pequeñas — solo desktop */}
          <div className="hidden lg:grid grid-rows-2 gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative rounded-lg overflow-hidden bg-black-deep min-h-[200px]"
            >
              <Image
                src="/images/fernte.webp"
                alt="Pantalla LED"
                fill
                className="object-contain p-6"
                sizes="50vw"
              />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs tracking-widest uppercase text-white/50 mb-0.5">Pantalla</p>
                <p className="font-bold text-sm">LED de alta visibilidad</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative rounded-lg overflow-hidden min-h-[200px]"
            >
              <Image
                src="/images/D_NQ_NP_2X_608816-MLA114388749364_082026-F.webp"
                alt="Acabado premium"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-deep/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs tracking-widest uppercase text-white/50 mb-0.5">Acabado</p>
                <p className="font-bold text-sm">Negro premium</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features — 2x2 en mobile, 4 col en desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-12 md:mb-20"
        >
          {[
            { label: "COMPACTO", value: "44×44mm", desc: "Cabe en cualquier espacio" },
            { label: "PANTALLA", value: "LED", desc: "Números grandes y claros" },
            { label: "CARGA", value: "USB-C", desc: "El cargador que ya tenés" },
            { label: "MODOS", value: "2", desc: "Gravedad y manual" },
          ].map((feat) => (
            <div key={feat.label} className="bg-white p-5 md:p-6 rounded-lg">
              <p className="text-xs tracking-widest uppercase text-gray-secondary mb-2">{feat.label}</p>
              <p className="text-2xl md:text-3xl font-bold mb-1">{feat.value}</p>
              <p className="text-xs md:text-sm text-gray-secondary">{feat.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center border-t border-gray-dark/10 pt-10 md:pt-16"
        >
          <blockquote className="text-2xl md:text-4xl font-bold max-w-3xl mx-auto leading-tight">
            &ldquo;El mejor diseño es el que pasa desapercibido hasta que lo necesitas.&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
