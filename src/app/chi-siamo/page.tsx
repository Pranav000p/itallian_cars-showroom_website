"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { sitoConfig } from "@/config/sito.config";
import PageTransition from "@/components/ui/PageTransition";

const storia = [
  { anno: "1990", evento: "Fondazione", desc: "VELOCITÀ nasce a Milano con la visione di portare l'eccellenza automobilistica italiana a un pubblico esclusivo." },
  { anno: "1998", evento: "Espansione", desc: "Apertura del nuovo showroom di 2.000 mq nel centro di Milano, con esposizione permanente di 40+ modelli." },
  { anno: "2005", evento: "Partnership Ferrari", desc: "Diventiamo concessionaria ufficiale Ferrari per la Lombardia, un traguardo storico per la nostra azienda." },
  { anno: "2012", evento: "Premio Eccellenza", desc: "Premiati come miglior concessionaria italiana per qualità del servizio da Confindustria Automobili." },
  { anno: "2020", evento: "Digitale", desc: "Lancio della piattaforma digitale per tour virtuali e acquisto online, primo in Italia per il segmento luxury." },
  { anno: "2024", evento: "Oggi", desc: "Oltre 4.200 clienti soddisfatti e 127 modelli disponibili, continuiamo a definire il lusso automobilistico." },
];

const team = [
  {
    nome: "Enzo Valenzano",
    ruolo: "Fondatore e Direttore Generale",
    iniziali: "EV",
    bio: "Con oltre 35 anni di esperienza nel settore delle auto di lusso, Enzo ha fondato Velocità per condividere la sua passione con il mondo.",
  },
  {
    nome: "Francesca Moretti",
    ruolo: "Direttrice Commerciale",
    iniziali: "FM",
    bio: "Specializzata nelle relazioni con clienti internazionali, Francesca assicura un servizio di acquisto su misura e personalizzato.",
  },
  {
    nome: "Marco Rinaldi",
    ruolo: "Capo Meccanico & Tech Lead",
    iniziali: "MR",
    bio: "Certificato dalle principali case automobilistiche italiane, Marco garantisce la perfezione tecnica di ogni veicolo prima della consegna.",
  },
];

const valori = [
  {
    titolo: "Passione",
    desc: "L'amore viscerale per i motori e per la bellezza senza tempo guida ogni nostra decisione e servizio.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    )
  },
  {
    titolo: "Perfezione",
    desc: "La cura maniacale dei dettagli e degli standard qualitativi su ogni singola vettura in esposizione.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21a3.745 3.745 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    )
  },
  {
    titolo: "Prestigio",
    desc: "Offriamo un'esperienza d'acquisto d'élite che onora il blasone dell'ingegneria automobilistica italiana.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499c-.105-.347-.492-.546-.84-.44a3.747 3.747 0 00-2.617 2.617c-.105.348.093.735.44.84l1.246.38a3.747 3.747 0 012.617 2.617c.105.348-.093.735-.44.84l-1.246.38a3.747 3.747 0 00-2.617 2.617c-.105.348.093.735.44.84l1.246.38a3.747 3.747 0 012.617 2.617c.105.348-.093.735-.44.84l-1.246.38a3.747 3.747 0 00-2.617 2.617c-.105.348.093.735.44.84l1.246.38c.348.105.735-.093.84-.44a3.747 3.747 0 012.617-2.617c.105-.348-.093-.735-.44-.84l-1.246-.38a3.747 3.747 0 00-2.617-2.617c-.105-.348.093-.735.44-.84l1.246-.38a3.747 3.747 0 012.617-2.617c.105-.348-.093-.735-.44-.84l-1.246-.38z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0z" />
      </svg>
    )
  }
];

export default function ChiSiamoPage() {
  return (
    <PageTransition>
      <div className="pt-28 pb-20 bg-[#0A0A0A] text-[var(--text-primary)]">
        
        {/* HERO SECTION */}
        <section className="px-6 md:px-16 max-w-5xl mx-auto text-center mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[var(--accent-red)]/5 blur-[100px] pointer-events-none" />

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mono-text text-xs tracking-[0.3em] uppercase mb-4 text-[var(--accent-red)]"
          >
            La Nostra Storia
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-light mb-6 tracking-wide text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Chi <span className="font-bold italic text-[var(--accent-gold)]">Siamo</span>
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-0.5 mx-auto mb-8 origin-center bg-[var(--accent-red)]"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="body-alt text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-[var(--text-secondary)]"
          >
            Dal 1990, VELOCITÀ rappresenta la passione automobilistica nel cuore di Milano. 
            Non siamo una semplice concessionaria, ma curatori delle più grandi opere d&apos;arte su quattro ruote prodotte in Italia.
          </motion.p>
        </section>

        {/* TIMELINE */}
        <section className="py-20 px-6 bg-[var(--bg-secondary)] border-y border-[var(--glass)] overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-light text-center mb-16 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
              Il Nostro <span className="font-bold italic text-[var(--accent-gold)]">Viaggio</span>
            </h2>
            
            <div className="relative border-l-2 md:border-l-0 md:flex md:justify-between md:items-start md:border-t-2 pt-8 md:pt-0" style={{ borderColor: "var(--accent-red)" }}>
              
              {/* Vertical timeline connector layout for mobile, horizontal for desktop */}
              {storia.map((s, i) => (
                <motion.div 
                   key={s.anno}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative pl-8 md:pl-0 md:flex-1 mb-10 md:mb-0 md:px-4 text-left md:text-center"
                >
                  {/* Dot marker */}
                  <div className="absolute -left-[9px] top-1.5 md:left-1/2 md:-translate-x-1/2 md:-top-[9px] w-4 h-4 rounded-full border-2 border-[var(--accent-red)] bg-[#0A0A0A] z-10 transition-transform duration-300 hover:scale-125 hover:bg-[var(--accent-gold)]" />
                  
                  <div className="md:pt-6">
                    <span className="display-text text-2xl font-bold tracking-wider text-[var(--accent-red)]">
                      {s.anno}
                    </span>
                    <h3 className="text-lg font-semibold mt-2 mb-3 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                      {s.evento}
                    </h3>
                    <p className="body-alt text-sm leading-relaxed text-[var(--text-secondary)] max-w-xs md:mx-auto">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="mono-text text-xs tracking-[0.3em] uppercase mb-3 text-[var(--accent-red)]">
              Persone e Passione
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
              Il Nostro <span className="font-bold italic text-[var(--accent-gold)]">Team</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((t, i) => (
              <motion.div 
                key={t.nome}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group p-8 border border-[var(--glass)] text-center bg-[var(--bg-secondary)]"
                style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.3)" }}
                whileHover={{ 
                  borderColor: "var(--accent-gold)",
                  boxShadow: "0 15px 40px rgba(212, 175, 55, 0.08)",
                  y: -5
                }}
              >
                {/* Monogram Badge */}
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center border-2 border-[var(--accent-gold)] bg-gradient-to-tr from-[#0e0e0e] to-[#252525] transition-transform duration-500 group-hover:scale-105">
                  <span className="display-text text-3xl font-light tracking-widest text-[var(--accent-gold)]">
                    {t.iniziali}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold mb-1 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                  {t.nome}
                </h3>
                <p className="mono-text text-xs tracking-wider uppercase mb-4 text-[var(--accent-gold)]">
                  {t.ruolo}
                </p>
                <p className="body-alt text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* VALORI */}
        <section className="py-20 px-6 bg-[var(--bg-secondary)] border-y border-[var(--glass)] text-[var(--text-primary)]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="mono-text text-xs tracking-[0.3em] uppercase mb-3 text-[var(--accent-gold)] font-medium">
                La Nostra Filosofia
              </p>
              <h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                I Nostri <span className="font-bold italic text-[var(--accent-gold)]">Valori</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {valori.map((v, i) => (
                <motion.div 
                  key={v.titolo}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center p-6"
                >
                  <div className="mb-6 p-4 rounded-full border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] bg-[#0A0A0A] shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                    {v.icon}
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-[var(--accent-gold)]" style={{ fontFamily: "var(--font-heading)" }}>
                    {v.titolo}
                  </h3>
                  <p className="body-alt text-sm leading-relaxed text-[var(--text-secondary)] max-w-sm">
                    {v.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SHOWROOM */}
        <section className="py-20 px-6 max-w-4xl mx-auto text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[var(--accent-red)]/5 blur-[90px] pointer-events-none" />

          <p className="mono-text text-xs tracking-[0.3em] uppercase mb-4 text-[var(--accent-red)]">
            Visita Lo Showroom
          </p>
          <h2 className="text-3xl md:text-5xl font-light mb-6 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
            Vivi l&apos;Esperienza di Persona
          </h2>
          <p className="body-alt text-base leading-relaxed mb-10 max-w-2xl mx-auto text-[var(--text-secondary)]">
            Il nostro salone espositivo si trova a {sitoConfig.indirizzo.citta}, in {sitoConfig.indirizzo.via}. 
            Vieni a scoprire da vicino le supercar più prestigiose d&apos;Italia.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a 
              href={sitoConfig.indirizzo.mappaUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 mono-text text-xs tracking-widest uppercase text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_15px_rgba(212,0,0,0.3)] bg-[var(--accent-red)]"
            >
              Ottieni Indicazioni
            </a>
            <Link 
              href="/contattaci"
              className="px-8 py-4 mono-text text-xs tracking-widest uppercase transition-all duration-300 hover:bg-[var(--glass)] hover:scale-105 active:scale-95 text-[var(--text-primary)] border border-[var(--glass)]"
            >
              Contattaci
            </Link>
          </div>
        </section>

      </div>
    </PageTransition>
  );
}
