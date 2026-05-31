"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const statistiche = [
  { valore: 127, suffisso: "+", etichetta: "Modelli in Stock" },
  { valore: 34, suffisso: "", etichetta: "Anni di Esperienza" },
  { valore: 4200, suffisso: "+", etichetta: "Clienti Felici" },
  { valore: 98, suffisso: "%", etichetta: "Soddisfazione Clienti" },
];

function Counter({ to, suffisso }: { to: number; suffisso: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * to));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(to);
    };
    requestAnimationFrame(step);
  }, [inView, to]);

  return (
    <span ref={ref} className="display-text text-5xl md:text-7xl font-semibold text-glow-gold"
      style={{ color: "var(--text-primary)" }}>
      {count.toLocaleString("it-IT")}{suffisso}
    </span>
  );
}

export default function NumeriSection() {
  return (
    <section className="relative py-44 px-6 overflow-hidden" style={{ backgroundColor: "var(--bg-primary)" }}>
      
      {/* Background ambient red glow spotlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-[var(--accent-red)]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-[var(--accent-red)]/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-12">
        {statistiche.map((s, i) => (
          <motion.div key={s.etichetta}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="text-center group">
            {/* Gold accent line */}
            <div className="w-8 h-[2px] mx-auto mb-6 transition-all duration-300 group-hover:w-16" style={{ backgroundColor: "var(--accent-gold)" }} />
            
            <Counter to={s.valore} suffisso={s.suffisso} />
            
            <p className="mono-text text-xs tracking-[0.2em] uppercase mt-4" style={{ color: "var(--text-secondary)" }}>
              {s.etichetta}
            </p>
          </motion.div>
        ))}
      </div>
      
      <style jsx global>{`
        .text-glow-gold {
          text-shadow: 0 0 20px rgba(212, 175, 55, 0.25);
        }
      `}</style>
    </section>
  );
}
