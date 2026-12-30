'use client';

import Hero from '@/components/Hero';
import ProductPresentation from '@/components/ProductPresentation';
import VideoSection from '@/components/VideoSection';
import HowItWorks from '@/components/HowItWorks';
import UseCases from '@/components/UseCases';
import DesignDetails from '@/components/DesignDetails';
import CTA from '@/components/CTA';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="min-h-screen">

      {/* 1. HERO — video banco.mp4 de fondo full screen */}
      <Hero />

      {/* 2. PRESENTACIÓN DEL PRODUCTO */}
      <ProductPresentation />

      {/* 3. VIDEO EDITORIAL — banco1.mp4, texto encima */}
      <VideoSection
        videoSrc="/videos/banco1.mp4"
        subtitle="Diseño"
        title={"NO ES SOLO\nUN OBJETO."}
        align="left"
        minHeight="min-h-[70vh]"
      />

      {/* 4. CÓMO FUNCIONA */}
      <HowItWorks />

      {/* 5. CASOS DE USO */}
      <UseCases />

      {/* 6. VIDEO EDITORIAL — banco2.mp4, texto centrado */}
      <VideoSection
        videoSrc="/videos/banco2.mp4"
        subtitle="Para cada momento"
        title={"EL TIEMPO\nES TUYO."}
        align="center"
        minHeight="min-h-[70vh]"
      />

      {/* 7. DETALLES DE DISEÑO */}
      <DesignDetails />

      {/* 8. VIDEO EDITORIAL — banco3.mp4, antes del CTA */}
      <VideoSection
        videoSrc="/videos/banco3.mp4"
        subtitle="Aprovechalo"
        title={"TU TIEMPO\nNO ESPERA."}
        align="right"
        minHeight="min-h-[60vh]"
      />

      {/* 9. CTA PRINCIPAL */}
      <CTA />

      {/* 10. FAQ */}
      <FAQ />

      {/* 11. FOOTER */}
      <Footer />

      {/* Botón flotante WhatsApp */}
      <WhatsAppButton />
    </main>
  );
}
