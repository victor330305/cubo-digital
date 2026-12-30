'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface VideoSectionProps {
  videoSrc: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  minHeight?: string;
}

export default function VideoSection({
  videoSrc,
  title,
  subtitle,
  align = 'left',
  minHeight = 'min-h-[60vh]',
}: VideoSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const alignClasses = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  };

  const titleLines = title.split('\n');

  return (
    <section
      ref={ref}
      className={`relative ${minHeight} flex items-end overflow-hidden bg-black-deep`}
    >
      {/* Video — centrado, sin desbordar */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black-deep/95 via-black-deep/40 to-black-deep/10" />
      </div>

      {/* Texto */}
      <div className={`relative z-10 w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24 pb-12 md:pb-24 flex flex-col ${alignClasses[align]}`}>
        {subtitle && (
          <motion.p
            className="text-xs font-semibold tracking-[0.3em] text-white/50 uppercase mb-3"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {subtitle}
          </motion.p>
        )}
        <motion.h2
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95]"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {titleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </motion.h2>
      </div>
    </section>
  );
}
