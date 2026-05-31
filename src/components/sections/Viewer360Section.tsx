"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

const CarViewer360 = dynamic(() => import("@/components/ui/CarViewer360"), { ssr: false });

const modelli = [
  {
    nome: "Maserati MC20",
    categoria: "Super Sport Nettuno",
    defaultColor: "#003366",
    coloriDisponibili: [
      { nome: "Blu Infinito", hex: "#003366" },
      { nome: "Bianco Audace", hex: "#F3F3F3" },
      { nome: "Grigio Mistero", hex: "#555555" },
      { nome: "Nero Enigma", hex: "#1A1A1A" },
    ],
    specifiche: [
      { etichetta: "Potenza Totale", valore: "630 CV" },
      { etichetta: "Motore Termico", valore: "V6 Nettuno Bi-Turbo" },
      { etichetta: "0 – 100 km/h", valore: "2.9 secondi" },
      { etichetta: "Velocità Massima", valore: "325 km/h" },
      { etichetta: "Prezzo Base", valore: "Da €260.000" },
    ],
  },
  {
    nome: "Lamborghini Huracán",
    categoria: "Super Sport V10",
    defaultColor: "#E6B800",
    coloriDisponibili: [
      { nome: "Arancio Borealis", hex: "#E65C00" },
      { nome: "Verde Mantis", hex: "#00B33C" },
      { nome: "Giallo Modena", hex: "#E6B800" },
      { nome: "Nero Daytona", hex: "#1A1A1A" },
    ],
    specifiche: [
      { etichetta: "Potenza Totale", valore: "640 CV" },
      { etichetta: "Motore Termico", valore: "V10 Aspirato" },
      { etichetta: "0 – 100 km/h", valore: "3.2 secondi" },
      { etichetta: "Velocità Massima", valore: "325 km/h" },
      { etichetta: "Prezzo Base", valore: "Da €260.000" },
    ],
  },
  {
    nome: "Maserati GranTurismo",
    categoria: "Lusso Nettuno",
    defaultColor: "#1A1A1A",
    coloriDisponibili: [
      { nome: "Blu Emozione", hex: "#003366" },
      { nome: "Grigio Maratea", hex: "#555555" },
      { nome: "Nero Daytona", hex: "#1A1A1A" },
      { nome: "Bianco Italia", hex: "#F3F3F3" },
    ],
    specifiche: [
      { etichetta: "Potenza Totale", valore: "550 CV" },
      { etichetta: "Motore Termico", valore: "V6 Nettuno Twin-Turbo" },
      { etichetta: "0 – 100 km/h", valore: "3.9 secondi" },
      { etichetta: "Velocità Massima", valore: "306 km/h" },
      { etichetta: "Prezzo Base", valore: "Da €175.000" },
    ],
  },
];

export default function Viewer360Section() {
  const [selezionato, setSelezionato] = useState(0);
  const modello = modelli[selezionato];
  const [carColor, setCarColor] = useState(modello.defaultColor);

  const handleModelChange = (idx: number) => {
    setSelezionato(idx);
    setCarColor(modelli[idx].defaultColor);
  };

  return (
    <section className="py-48 bg-[#0A0A0A] overflow-hidden border-t border-[var(--glass)]">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 mb-28 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div>
          <p className="mono-text text-xs tracking-[0.3em] uppercase mb-3 text-[var(--accent-red)]">
            Esplora a 360°
          </p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-heading)" }}>
            Visore <span className="font-bold italic text-[var(--accent-gold)]">Interattivo</span>
          </h2>
        </div>

        {/* Brand/Model Selection Buttons */}
        <div className="flex gap-3 flex-wrap">
          {modelli.map((m, i) => (
            <button
              key={m.nome}
              onClick={() => handleModelChange(i)}
              className="px-5 py-2.5 mono-text text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 active:scale-95"
              style={{
                backgroundColor: i === selezionato ? "var(--accent-red)" : "transparent",
                color: i === selezionato ? "var(--text-primary)" : "var(--text-secondary)",
                border: i === selezionato ? "1px solid var(--accent-red)" : "1px solid var(--glass)",
                boxShadow: i === selezionato ? "0 4px 15px rgba(212,0,0,0.3)" : "none",
              }}
            >
              {m.nome.split(" ").slice(-1)[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main interactive visualization block */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16">
        
        {/* Three.js Canvas container */}
        <div className="relative h-[400px] md:h-[500px] bg-[#0E0E0E] border border-[var(--glass)]"
          style={{
            boxShadow: "inset 0 0 50px rgba(0, 0, 0, 0.9)",
          }}
        >
          {/* Decorative floor reflection grid lines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(rgba(212,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,0,0,0.03) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(ellipse 80% 60% at 50% 80%, black 50%, transparent 100%)",
            }}
          />
          
          <CarViewer360 key={`${selezionato}-${carColor}`} carColor={carColor} />
        </div>

        {/* Dynamic Spec and Customizer Panel */}
        <div className="flex flex-col justify-between p-8 bg-[var(--bg-secondary)] border border-[var(--glass)] relative">
          
          {/* Top segment: Brand Spec Info */}
          <div>
            <p className="mono-text text-[10px] tracking-widest uppercase mb-1 text-[var(--accent-gold)] font-medium">
              {modello.categoria}
            </p>
            <h3 className="text-3xl font-light mb-6 text-[var(--text-primary)]">
              {modello.nome}
            </h3>

            {/* Configurator Palette chips */}
            <div className="mb-8 pb-6 border-b border-[var(--glass)]">
              <p className="mono-text text-[9px] tracking-widest uppercase text-[var(--text-secondary)] mb-3 font-semibold">
                Vernice Carrozzeria
              </p>
              <div className="flex gap-3">
                {modello.coloriDisponibili.map((c) => (
                  <button
                    key={c.nome}
                    onClick={() => setCarColor(c.hex)}
                    className="w-7 h-7 rounded-full border-2 transition-all duration-300 hover:scale-110 active:scale-95"
                    style={{
                      backgroundColor: c.hex,
                      borderColor: carColor === c.hex ? "var(--accent-gold)" : "transparent",
                      boxShadow: carColor === c.hex ? "0 0 10px rgba(212,175,55,0.4)" : "none",
                    }}
                    title={c.nome}
                  />
                ))}
              </div>
            </div>

            {/* Performance Specifications */}
            <div className="flex flex-col gap-3.5">
              {modello.specifiche.map((spec) => (
                <div
                  key={spec.etichetta}
                  className="flex justify-between items-center pb-2 border-b border-[var(--glass)]"
                >
                  <span className="mono-text text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
                    {spec.etichetta}
                  </span>
                  <span className="mono-text text-xs text-[var(--text-primary)] font-medium">
                    {spec.valore}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom segment: Contact button */}
          <div className="mt-8">
            <a
              href="/contattaci"
              className="block w-full py-4 text-center mono-text text-[10px] tracking-widest uppercase text-white bg-[var(--accent-red)] font-semibold transition-all duration-300 hover:brightness-110 hover:shadow-[0_4px_20px_rgba(212,0,0,0.4)]"
            >
              Prenota un Test Drive
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}
