'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const steps = [
    {
      number: "01",
      title: "SELECCIONA EL TIEMPO",
      description: "Usá los botones S (segundos) y M (minutos) para configurar el tiempo que necesitás.",
    },
    {
      number: "02",
      title: "ACTIVA EL TEMPORIZADOR",
      description: "Presioná ST/SP para iniciar. O en modo gravedad, simplemente girá el cubo.",
    },
    {
      number: "03",
      title: "CONCÉNTRATE",
      description: "La pantalla LED muestra el tiempo restante. Al finalizar, una alarma te avisa.",
    },
  ];

  return (
    <section className="py-16 md:py-32 bg-gray-light overflow-hidden" ref={ref}>
      <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-16"
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4">
            ACTIVARLO ES
            <br />
            ASÍ DE SIMPLE.
          </h2>
          <p className="text-sm md:text-xl text-gray-secondary max-w-xl">
            Dos modos de uso: detección por gravedad o control manual. Vos elegís.
          </p>
        </motion.div>

        {/* Mobile: pasos verticales + imagen abajo */}
        {/* Desktop: imagen izquierda, pasos derecha */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-12 md:mb-20">

          {/* Pasos — arriba en mobile, derecha en desktop */}
          <div className="space-y-8 lg:order-2">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="flex gap-5 items-start"
              >
                <div className="text-4xl md:text-5xl font-bold text-black-deep/10 leading-none flex-shrink-0 w-12 md:w-16">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-base md:text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-gray-secondary text-sm md:text-base leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Imagen — abajo en mobile, izquierda en desktop */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-square w-full max-w-sm mx-auto lg:max-w-none lg:order-1"
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden">
              <Image
                src="/images/D_NQ_NP_2X_841102-MLA114871165026_082026-F.webp"
                alt="Modo gravedad y manual del temporizador CUBO"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>

        {/* Controles — layout horizontal en mobile, 50/50 en desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="rounded-lg overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Imagen trasera */}
            <div className="relative aspect-square md:aspect-auto md:min-h-[360px] bg-black-deep">
              <Image
                src="/images/D_NQ_NP_2X_761633-MLA114871166434_082026-F.webp"
                alt="Controles del temporizador CUBO"
                fill
                className="object-contain p-6 md:p-8"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Info controles */}
            <div className="bg-black-deep text-white p-8 md:p-10 flex flex-col justify-center">
              <p className="text-xs tracking-widest uppercase text-white/50 mb-4">Controles</p>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">TODO BAJO CONTROL.</h3>
              <div className="space-y-3">
                {[
                  { key: "S", label: "Segundos", desc: "Ajuste rápido de segundos" },
                  { key: "M", label: "Minutos", desc: "Configuración de minutos" },
                  { key: "ST/SP", label: "Inicio / Pausa", desc: "Arranca o pausa el tiempo" },
                  { key: "VOL", label: "Volumen", desc: "Mute, nivel 1 o nivel 2" },
                  { key: "USB-C", label: "Carga", desc: "Carga rápida por USB-C" },
                ].map((ctrl) => (
                  <div key={ctrl.key} className="flex items-center gap-3">
                    <span className="bg-white/10 text-white text-xs font-bold px-2 py-1.5 rounded w-14 text-center flex-shrink-0">
                      {ctrl.key}
                    </span>
                    <span className="font-semibold text-sm">{ctrl.label}</span>
                    <span className="text-white/40 text-xs hidden sm:inline">— {ctrl.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
