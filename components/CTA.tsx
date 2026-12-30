'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="comprar" className="relative py-20 md:py-40 bg-black-deep overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Mobile: columna. Desktop: 2 columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Imagen producto */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative aspect-square w-full max-w-xs sm:max-w-sm mx-auto lg:max-w-none"
          >
            <Image
              src="/images/D_NQ_NP_2X_608816-MLA114388749364_082026-F.webp"
              alt="Temporizador CUBO - Comprá ahora"
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 1024px) 80vw, 50vw"
            />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/4 bg-white/10 blur-3xl rounded-full" />
          </motion.div>

          {/* Contenido */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white"
          >
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[0.95] mb-6">
              TU TIEMPO
              <br />
              NO SE DETIENE.
              <br />
              <span className="text-gray-secondary">APROVÉCHALO.</span>
            </h2>

            <p className="text-base md:text-xl text-gray-secondary mb-8 max-w-md leading-relaxed">
              Descubrí una manera diferente de organizar tus actividades.
            </p>

            {/* Precio */}
            <div className="mb-8">
              <div className="inline-block border border-white/20 px-5 py-3 rounded-sm">
                <span className="text-white/50 text-xs tracking-widest uppercase block mb-1">Precio</span>
                <div className="text-3xl md:text-4xl font-bold">$XX.XXX</div>
                <span className="text-xs text-white/40 mt-1 block">* Precio a confirmar</span>
              </div>
            </div>

            {/* Botones — full width en mobile */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href="#"
                className="px-8 py-4 bg-white text-black-deep font-bold tracking-wider text-sm hover:bg-gray-light transition-all duration-300 text-center w-full sm:w-auto"
              >
                QUIERO EL MÍO
              </a>
              <a
                href="https://wa.me/5491169044211"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/40 text-white font-bold tracking-wider text-sm hover:border-white hover:bg-white/10 transition-all duration-300 text-center flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                CONSULTAR POR WHATSAPP
              </a>
            </div>

            {/* Beneficios */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm text-white/50">
              {["Envíos disponibles", "Múltiples medios de pago", "Atención personalizada"].map((b) => (
                <div key={b} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-white/30 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {b}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
