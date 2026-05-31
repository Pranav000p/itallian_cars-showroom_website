"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

const HeroCanvas3D = dynamic(() => import("@/components/ui/HeroCanvas3D"), { ssr: false });

const heroStats = [
  { numero: "127", etichetta: "Modelli Disponibili" },
  { numero: "34", etichetta: "Anni di Esperienza" },
  { numero: "4.200+", etichetta: "Clienti Soddisfatti" },
];

export default function HeroSection() {
  const [lightsOn, setLightsOn] = useState(false);
  const [engineStarted, setEngineStarted] = useState(false);
  const [headlineVisible, setHeadlineVisible] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);

  return (
    <section className="relative h-screen min-h-[720px] overflow-hidden flex flex-col justify-between" style={{ background: 'linear-gradient(135deg, #0d0d12 0%, #0a0a10 40%, #10101a 100%)' }}>
      
      {/* 3D WebGL Canvas Loaded dynamically client-side only */}
      <HeroCanvas3D 
        onLightsOn={setLightsOn}
        onEngineStarted={setEngineStarted}
        onHeadlineVisible={setHeadlineVisible}
        onModelLoaded={setModelLoaded}
      />

      {/* Travertine-Marble Subtle texture overlay */}
      <div className="absolute inset-0 pointer-events-none marble-texture z-[1]" />

      {/* Studio Shadow Gradient masks */}
      <div className="absolute inset-0 pointer-events-none z-[1]" 
        style={{
          background: "linear-gradient(to right, rgba(13, 13, 18, 0.9) 0%, rgba(13, 13, 18, 0.3) 30%, transparent 55%)"
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none z-[1]"
        style={{
          background: "linear-gradient(to top, #0d0d12 0%, transparent 100%)"
        }}
      />

      {/* Cinematic HUD Info — Top Left */}
      <div className="absolute top-28 left-6 md:left-12 z-10 hidden sm:block pointer-events-none">
        <div className="flex items-center gap-2 border-l-2 border-[var(--accent-red)] pl-3">
          <div>
            <p className="mono-text text-[9px] tracking-[0.25em] text-[var(--accent-gold)] uppercase">Showroom Live</p>
            <p className="mono-text text-[10px] tracking-wider text-[var(--text-secondary)] mt-0.5">MILANO // 45.4642° N, 9.1900° E</p>
          </div>
        </div>
      </div>

      {/* Main Luxury Content Column (Left Side) */}
      <div className="relative z-10 flex-grow flex items-center px-6 md:px-16 max-w-7xl mx-auto w-full pointer-events-none">
        <div className="max-w-2xl mt-12">
          
          {/* Diagnostic System Info */}
          <div className="mono-text text-[10px] tracking-[0.3em] uppercase text-[var(--text-secondary)] mb-6 flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${lightsOn ? 'bg-[var(--accent-red)]' : 'bg-orange-500'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${lightsOn ? 'bg-[var(--accent-red)]' : 'bg-orange-500'}`}></span>
            </span>
            <span>
              {!modelLoaded 
                ? "CARICAMENTO VETTURA 3D..."
                : (lightsOn ? (engineStarted ? "DIAGNOSTICA: MOTORE AVVIATO" : "DIAGNOSTICA: FARI ACCESI") : "INIZIALIZZAZIONE SISTEMA")
              }
            </span>
          </div>

          <AnimatePresence>
            {headlineVisible && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto"
              >
                {/* Italian Luxury Headline */}
                <h1 className="display-text text-4xl md:text-6xl font-extralight tracking-tight leading-none mb-1 text-[var(--text-primary)]">
                  L&apos;Arte
                </h1>
                <h1 className="display-text text-5xl md:text-7xl font-bold italic leading-none mb-8 text-[var(--accent-red)] text-glow">
                  di Guidare.
                </h1>

                {/* Subtitle / Intro block */}
                <p className="body-alt text-base md:text-lg max-w-md leading-relaxed text-[var(--text-secondary)] mb-10">
                  La fusione perfetta tra ingegneria estrema ed emozione pura. Scopri una collezione che ridefinisce i confini del lusso e delle prestazioni su strada.
                </p>

                {/* Interactive CTA buttons */}
                <div className="flex gap-4 sm:gap-6 flex-wrap">
                  <a href="#vetrina"
                    className="px-8 py-4 bg-[var(--accent-red)] text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:brightness-110 hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(212,0,0,0.4)]">
                    Esplora Collezione
                  </a>
                  <a href="/contattaci"
                    className="px-8 py-4 bg-transparent text-[var(--text-primary)] border border-[var(--glass)] text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:bg-[var(--glass)] hover:scale-105 active:scale-95">
                    Prenota Esperienza
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Floating diagnostics HUD stats (Bottom Left overlay) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 pb-12 pointer-events-none">
        <div className="hidden md:flex gap-16 border-t border-[var(--glass)] pt-8 justify-between">
          <div className="flex gap-16">
            {heroStats.map((s, i) => (
              <motion.div 
                key={s.etichetta}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: headlineVisible ? 1 : 0, y: headlineVisible ? 0 : 15 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
              >
                <p className="display-text text-3xl font-light text-[var(--accent-gold)]">{s.numero}</p>
                <p className="mono-text text-[9px] tracking-widest uppercase text-[var(--text-secondary)] mt-1">{s.etichetta}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: headlineVisible ? 0.7 : 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex items-center gap-3 self-end text-right"
          >
            <div>
              <p className="mono-text text-[9px] tracking-widest text-[var(--text-secondary)]">ACTIVE PERFORMANCE MODE</p>
              <p className="mono-text text-[10px] text-[var(--accent-red)] font-semibold mt-0.5">VELOCITÀ QUADRIFOGLIO VERDE</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none opacity-40">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-10 bg-[var(--accent-gold)]"
        />
        <p className="mono-text text-[8px] tracking-[0.3em] uppercase text-[var(--text-secondary)]">Scorri</p>
      </div>

      {/* Text Glow Utility Styling */}
      <style jsx global>{`
        .text-glow {
          text-shadow: 0 0 30px rgba(212, 0, 0, 0.35);
        }
      `}</style>

    </section>
  );
}
