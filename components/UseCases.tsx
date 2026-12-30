'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function UseCases() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const cases = [
    {
      title: "TRABAJO",
      subtitle: "Productividad máxima",
      image: "/images/D_NQ_NP_2X_871185-MLA116247279401_082026-F.webp",
    },
    {
      title: "COCINA",
      subtitle: "Tiempo perfecto",
      image: "/images/D_NQ_NP_2X_723540-MLA116247487875_082026-F.webp",
    },
    {
      title: "EJERCICIO",
      subtitle: "Entrená mejor",
      image: "/images/D_NQ_NP_2X_811780-MLA116247045577_082026-F.webp",
    },
    {
      title: "MEDITACIÓN",
      subtitle: "Paz interior",
      image: "/images/D_NQ_NP_2X_634392-MLA116247034909_082026-F.webp",
    },
  ];

  return (
    <section className="py-16 md:py-32 bg-white overflow-hidden" ref={ref}>
      <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-16"
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-3">
            UN CUBO.
            <br />
            MUCHAS POSIBILIDADES.
          </h2>
          <p className="text-sm md:text-xl text-gray-secondary max-w-xl">
            Adapta el temporizador a cada momento de tu día.
          </p>
        </motion.div>

        {/* Grid 2x2 en mobile, 4 columnas en desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
          {cases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer"
            >
              <Image
                src={useCase.image}
                alt={`Temporizador CUBO - ${useCase.title}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-deep/80 via-black-deep/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                <p className="text-white/60 text-xs tracking-wider uppercase mb-0.5">{useCase.subtitle}</p>
                <h3 className="text-white text-sm md:text-xl font-bold">{useCase.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Imagen wide — general */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative aspect-video rounded-lg overflow-hidden group"
        >
          <Image
            src="/images/general.webp"
            alt="Temporizador CUBO - Una herramienta, infinitos resultados"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black-deep/80 via-black-deep/30 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-12">
            <p className="text-white/60 text-xs tracking-widest uppercase mb-2">Concentración total</p>
            <h3 className="text-white text-2xl md:text-4xl font-bold">ESTUDIO Y PRODUCTIVIDAD</h3>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-xl md:text-2xl font-bold mb-5">¿En qué vas a usar el tuyo?</p>
          <a
            href="#comprar"
            className="inline-block px-10 py-4 bg-black-deep text-white font-semibold tracking-wider text-sm hover:bg-gray-dark transition-all duration-300"
          >
            QUIERO EL MÍO
          </a>
        </motion.div>
      </div>
    </section>
  );
}
