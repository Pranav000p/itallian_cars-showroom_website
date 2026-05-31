"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const vantaggi = [
  { titolo: "Consulenza Personalizzata", desc: "Il nostro team di esperti ti guida nella scelta dell'auto perfetta per il tuo stile di vita." },
  { titolo: "Finanziamento Su Misura", desc: "Soluzioni finanziarie flessibili adattate alle tue esigenze, con tassi competitivi." },
  { titolo: "Test Drive Esclusivo", desc: "Prova la tua futura automobile su percorsi selezionati nella città di Milano." },
  { titolo: "Assistenza Post-Vendita", desc: "Centro assistenza certificato con tecnici qualificati e ricambi originali." },
  { titolo: "Garanzia Estesa", desc: "Programmi di garanzia fino a 5 anni per una tranquillità assoluta." },
];

export default function EsperienzaSection() {
  return (
    <section className="py-44 bg-[#0A0A0A] border-t border-[var(--glass)]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-20 items-center">
        {/* Left — Image with gold frame */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          {/* Gold frame offset */}
          <div className="absolute -top-4 -left-4 w-full h-full border-2"
            style={{ borderColor: "var(--accent-gold)" }} />
          <div className="relative h-[400px] md:h-[480px] overflow-hidden">
            <Image src="/images/showroom-interior.png" alt="Showroom" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-6 -right-4 p-5 shadow-[0_4px_20px_rgba(212,0,0,0.3)]"
            style={{ backgroundColor: "var(--accent-red)" }}>
            <p className="display-text text-4xl font-semibold text-white">34</p>
            <p className="mono-text text-[10px] tracking-widest uppercase text-white mt-1">
              Anni di<br />Eccellenza
            </p>
          </div>
        </motion.div>

        {/* Right — Feature list */}
        <div>
          <motion.p className="mono-text text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--accent-red)" }}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Perché Sceglierci
          </motion.p>
          <motion.h2 className="text-3xl md:text-5xl font-light mb-10 text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-heading)" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            L&apos;Eccellenza<br />Come <span className="font-bold italic text-[var(--accent-gold)]">Standard</span>
          </motion.h2>

          <div className="flex flex-col gap-0">
            {vantaggi.map((v, i) => (
              <motion.div key={v.titolo}
                className="group py-5 border-b cursor-pointer"
                style={{ borderColor: "var(--glass)" }}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}>
                <div className="flex items-start gap-4">
                  {/* Check circle icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" className="mt-0.5 shrink-0 transition-colors duration-300 group-hover:fill-[var(--accent-red)]"
                    style={{ fill: "var(--accent-gold)" }}>
                    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"/>
                  </svg>
                  <div>
                    <p className="font-semibold text-base mb-1 text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent-gold)]" style={{ fontFamily: "var(--font-heading)" }}>
                      {v.titolo}
                    </p>
                    <p className="text-sm leading-relaxed max-h-0 overflow-hidden group-hover:max-h-20
                      transition-all duration-500 text-[var(--text-secondary)]">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
