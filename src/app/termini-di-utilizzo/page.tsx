"use client";
import { motion } from "framer-motion";
import { sitoConfig } from "@/config/sito.config";
import PageTransition from "@/components/ui/PageTransition";

export default function TerminiDiUtilizzoPage() {
  return (
    <PageTransition>
      <div className="pt-28 pb-20 bg-[#0A0A0A] text-[var(--text-primary)]">
        <div className="max-w-3xl mx-auto px-6">
          
          {/* Header */}
          <header className="mb-12 border-b border-[var(--glass)] pb-8 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-[var(--accent-red)]/5 blur-[80px] pointer-events-none" />

            <p className="mono-text text-[10px] tracking-[0.3em] uppercase mb-2 text-[var(--accent-red)]">
              Documento Legale
            </p>
            <h1 className="text-4xl md:text-5xl font-light mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Termini di Utilizzo
            </h1>
            <p className="text-xs text-[var(--text-secondary)] font-mono">
              Ultimo aggiornamento: {new Date().toLocaleDateString("it-IT", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </header>

          {/* Content */}
          <article className="prose prose-invert max-w-none text-[var(--text-secondary)] leading-relaxed text-sm md:text-base flex flex-col gap-8">
            
            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                1. Accettazione dei Termini
              </h2>
              <p className="body-alt">
                Accedendo e utilizzando il sito web di {sitoConfig.nome} (&ldquo;Sito&rdquo;), l&apos;utente accetta di essere vincolato dai presenti Termini di Utilizzo, da tutte le leggi e dai regolamenti applicabili. Se non si accettano questi termini, è vietato utilizzare o accedere a questo Sito.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                2. Utilizzo del Sito Web
              </h2>
              <p className="body-alt">
                Il Sito è destinato a fornire informazioni commerciali relative ai nostri servizi, ai veicoli disponibili e a facilitare il contatto con il nostro showroom di {sitoConfig.indirizzo.citta}. È vietato utilizzare il Sito per scopi illegali, dannosi o diffamatori, o in modo tale da compromettere la funzionalità dello stesso.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                3. Proprietà Intellettuale
              </h2>
              <p className="body-alt">
                Tutti i contenuti presenti sul Sito, inclusi testi, grafiche, loghi, icone, immagini, file audio, video, codice sorgente e software sono di proprietà esclusiva di {sitoConfig.nome} o dei rispettivi concessori di licenza e sono protetti dalle leggi italiane ed internazionali sul diritto d&apos;autore e sulla proprietà intellettuale.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                4. Informazioni sui Prodotti e Prezzi
              </h2>
              <p className="body-alt">
                Sebbene {sitoConfig.nome} compia ogni ragionevole sforzo per garantire che le informazioni sui veicoli (inclusi prezzi, prestazioni, disponibilità e schede tecniche) siano accurate e aggiornate, tali dati hanno uno scopo puramente informativo e illustrativo e non costituiscono una proposta contrattuale di vendita. I dettagli finali saranno confermati esclusivamente in sede di trattativa privata presso il nostro showroom.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                5. Limitazione di Responsabilità
              </h2>
              <p className="body-alt">
                {sitoConfig.nome} non sarà in alcun caso responsabile per danni di qualsiasi tipo (inclusi, senza limitazione, danni per perdita di dati o profitti, o interruzione dell&apos;attività) derivanti dall&apos;uso o dall&apos;impossibilità di utilizzare i materiali presenti sul Sito, anche nel caso in cui un rappresentante autorizzato sia stato informato della possibilità di tali danni.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                6. Link a Siti di Terze Parti
              </h2>
              <p className="body-alt">
                Il Sito potrebbe contenere collegamenti a siti esterni gestiti da terzi. {sitoConfig.nome} non esercita alcun controllo su tali siti e non si assume alcuna responsabilità per i loro contenuti, politiche sulla privacy o pratiche commerciali. L&apos;inclusione di tali collegamenti non implica l&apos;approvazione del sito collegato.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                7. Modifiche ai Termini
              </h2>
              <p className="body-alt">
                {sitoConfig.nome} si riserva il diritto di rivedere e modificare i presenti Termini di Utilizzo in qualsiasi momento senza preavviso. Utilizzando il Sito, l&apos;utente accetta di essere vincolato dalla versione corrente di questi termini.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                8. Legge Applicabile e Foro Competente
              </h2>
              <p className="body-alt">
                Qualsiasi controversia o reclamo derivante da o relativo all&apos;uso del Sito sarà regolato dalle leggi dello Stato Italiano, e sarà sottoposto alla giurisdizione esclusiva del Foro di Milano.
              </p>
            </section>

            <section className="flex flex-col gap-3 border-t border-[var(--glass)] pt-6 mt-6">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                9. Contatti
              </h2>
              <p className="body-alt">
                Per qualsiasi domanda relativa ai presenti Termini di Utilizzo, potete contattarci all&apos;indirizzo email:{" "}
                <a href={`mailto:${sitoConfig.contatti.email}`} className="text-[var(--accent-red)] hover:underline font-medium">
                  {sitoConfig.contatti.email}
                </a>
                .
              </p>
            </section>

          </article>
        </div>
      </div>
    </PageTransition>
  );
}
