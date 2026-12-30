'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "¿Cómo funciona el temporizador CUBO?",
      answer: "El CUBO es un temporizador digital con pantalla LED de alta visibilidad. Podés configurar el tiempo usando los botones S (segundos) y M (minutos), y activarlo con ST/SP. También cuenta con modo detección por gravedad: al girar el cubo, el sensor detecta la orientación y activa automáticamente el tiempo asignado a esa cara.",
    },
    {
      question: "¿Cuáles son los modos de uso?",
      answer: "Tiene dos modos: Modo Gravedad, donde al girar el cubo se activa automáticamente el temporizador de esa cara; y Modo Manual, donde vos configurás y controlás el tiempo con los botones físicos.",
    },
    {
      question: "¿Cómo se configura el tiempo?",
      answer: "Usás el botón S para ajustar los segundos y el botón M para los minutos. Una vez configurado, presionás ST/SP para iniciar la cuenta regresiva. En modo gravedad, cada cara del cubo corresponde a un tiempo predeterminado.",
    },
    {
      question: "¿Qué tamaño tiene?",
      answer: "El CUBO mide 44 mm de ancho × 44 mm de alto × 46 mm de profundidad. Es compacto y liviano, ideal para escritorios, mesadas o cualquier superficie.",
    },
    {
      question: "¿Cómo se carga?",
      answer: "El temporizador CUBO se carga por cable USB-C, el mismo conector que usan la mayoría de los dispositivos modernos. No necesitás comprar ningún accesorio adicional.",
    },
    {
      question: "¿Tiene alarma sonora?",
      answer: "Sí. Al finalizar el tiempo suena una alarma. Podés controlar el volumen con 3 niveles: Mute (silencio), Vibrador/Volumen nivel 1, y Volumen nivel 2 (máximo).",
    },
    {
      question: "¿Qué incluye la caja?",
      answer: "La caja incluye el temporizador CUBO y el cable USB-C para carga. Para información exacta sobre el contenido completo, consultanos por WhatsApp.",
    },
    {
      question: "¿Cuáles son los medios de pago?",
      answer: "Aceptamos múltiples medios de pago. Para conocer las opciones disponibles y posibles cuotas, contactanos por WhatsApp.",
    },
    {
      question: "¿Realizan envíos?",
      answer: "Sí, realizamos envíos. Para conocer costos y tiempos de entrega a tu zona, consultanos directamente por WhatsApp.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-center">
            PREGUNTAS
            <br />
            FRECUENTES
          </h2>
          <p className="text-xl text-gray-secondary text-center mb-16">
            Todo lo que necesitás saber sobre el temporizador CUBO.
          </p>

          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="border-b border-gray-dark/10"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex justify-between items-center text-left gap-8 hover:opacity-70 transition-opacity duration-200"
                >
                  <span className="text-lg font-semibold">{faq.question}</span>
                  <motion.svg
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-5 h-5 flex-shrink-0 text-gray-secondary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? 'auto' : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-gray-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-16 text-center bg-gray-light p-10 rounded-lg"
          >
            <h3 className="text-2xl font-bold mb-3">¿Tenés otra pregunta?</h3>
            <p className="text-gray-secondary mb-6">
              Estamos para ayudarte. Respondemos a la brevedad.
            </p>
            <a
              href="https://wa.me/5491169044211"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black-deep text-white font-semibold tracking-wider text-sm hover:bg-gray-dark transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              ESCRIBINOS POR WHATSAPP
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
