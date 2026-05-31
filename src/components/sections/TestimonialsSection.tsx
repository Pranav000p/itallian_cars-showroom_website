"use client";
import { motion } from "framer-motion";

const testimonianze = [
  {
    testo: "Un'esperienza straordinaria. Il team di Velocità mi ha aiutato a trovare la Ferrari dei miei sogni con professionalità e passione.",
    nome: "Alessandro Ferretti",
    ruolo: "Imprenditore, Milano",
  },
  {
    testo: "Il servizio è eccezionale. Dall'acquisto all'assistenza, ogni momento è stato curato nei minimi dettagli. Non tornerei mai indietro.",
    nome: "Giulia Moretti",
    ruolo: "Architetto, Roma",
  },
  {
    testo: "La mia Lamborghini è perfetta e il processo di acquisto è stato incredibilmente fluido. Consiglio vivamente Velocità.",
    nome: "Marco Bianchi",
    ruolo: "CEO, Torino",
  },
  {
    testo: "Professionalità e competenza uniche. Il test drive è stato un'emozione indescrivibile. Grazie al team per la cura e attenzione.",
    nome: "Sofia Romano",
    ruolo: "Medico, Firenze",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-48 overflow-hidden bg-[#0A0A0A] border-t border-[var(--glass)]">
      
      {/* Background ambient red glow spotlights */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[var(--accent-red)]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 mb-28">
        <p className="mono-text text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--accent-red)" }}>
          Cosa Dicono di Noi
        </p>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
          Le Loro <span className="font-bold italic text-[var(--accent-gold)]">Storie</span>
        </h2>
      </div>

      {/* Horizontal scroll strip */}
      <div className="flex gap-14 px-6 md:px-16 overflow-x-auto pb-10 scrollbar-none snap-x snap-mandatory max-w-7xl mx-auto">
        {testimonianze.map((t, i) => (
          <motion.div
            key={t.nome}
            className="min-w-[320px] md:min-w-[390px] p-8 snap-start border border-[var(--glass)] hover:border-[var(--accent-gold)]/40 transition-all duration-500 hover:-translate-y-2"
            style={{ backgroundColor: "var(--bg-secondary)", flexShrink: 0, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}>
            {/* Large red quote mark */}
            <span className="display-text text-7xl font-bold leading-none select-none pointer-events-none block h-6"
              style={{ color: "var(--accent-red)", opacity: 0.25 }}>
              &ldquo;
            </span>
            <p className="display-text text-lg md:text-xl italic leading-relaxed text-[var(--text-primary)] mt-2">
              {t.testo}
            </p>
            <div className="mt-8 pt-4 border-t" style={{ borderColor: "var(--glass)" }}>
              <p className="font-semibold text-sm text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>{t.nome}</p>
              <p className="mono-text text-[10px] tracking-wider text-[var(--accent-gold)] mt-1 uppercase font-medium">{t.ruolo}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
