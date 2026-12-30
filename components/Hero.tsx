'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black-deep">

      {/* VIDEO — siempre centrado, cubre sin desbordar */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto"
        >
          <source src="/videos/banco.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black-deep/70" />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 flex flex-col items-start justify-center min-h-screen py-24 max-w-screen-xl mx-auto">

        <motion.p
          className="text-xs font-semibold tracking-[0.3em] text-white/50 mb-5 uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Temporizador Digital
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] text-white mb-6 md:mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          EL TIEMPO.
          <br />
          <span className="text-white/50">A TU MANERA.</span>
        </motion.h1>

        <motion.p
          className="text-base md:text-xl text-white/60 mb-10 max-w-sm md:max-w-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Una forma más simple e inteligente de organizar tu tiempo.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <a
            href="#producto"
            className="px-8 py-4 bg-white text-black-deep font-semibold hover:bg-gray-light transition-all duration-300 text-center tracking-wider text-sm w-full sm:w-auto"
          >
            DESCUBRIR PRODUCTO
          </a>
          <a
            href="#comprar"
            className="px-8 py-4 border border-white/40 text-white font-semibold hover:border-white hover:bg-white/10 transition-all duration-300 text-center tracking-wider text-sm w-full sm:w-auto"
          >
            COMPRAR AHORA
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/40 gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="text-xs tracking-[0.3em] uppercase">Descubrir</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
