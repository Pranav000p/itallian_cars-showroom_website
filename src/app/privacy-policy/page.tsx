"use client";
import { motion } from "framer-motion";
import { sitoConfig } from "@/config/sito.config";
import PageTransition from "@/components/ui/PageTransition";

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <div className="pt-28 pb-20 bg-[#0A0A0A] text-[var(--text-primary)]">
        <div className="max-w-3xl mx-auto px-6">
          
          {/* Header */}
          <header className="mb-12 border-b border-[var(--glass)] pb-8 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-[var(--accent-red)]/5 blur-[80px] pointer-events-none" />

            <p className="mono-text text-[10px] tracking-[0.3em] uppercase mb-2 text-[var(--accent-red)]">
              Informativa sulla Privacy
            </p>
            <h1 className="text-4xl md:text-5xl font-light mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Privacy &amp; Policy
            </h1>
            <p className="text-xs text-[var(--text-secondary)] font-mono">
              In conformità con il Regolamento UE 2016/679 (GDPR) • Aggiornato a maggio 2026
            </p>
          </header>

          {/* Content */}
          <article className="prose prose-invert max-w-none text-[var(--text-secondary)] leading-relaxed text-sm md:text-base flex flex-col gap-8">
            
            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                1. Titolare del Trattamento dei Dati
              </h2>
              <p className="body-alt">
                Il Titolare del Trattamento dei dati raccolti tramite questo Sito è:<br />
                <strong className="text-white">{sitoConfig.nome} S.r.l.</strong><br />
                {sitoConfig.indirizzo.via}, {sitoConfig.indirizzo.cap} {sitoConfig.indirizzo.citta} ({sitoConfig.indirizzo.provincia}), {sitoConfig.indirizzo.paese}<br />
                Email: <a href={`mailto:${sitoConfig.contatti.email}`} className="text-[var(--accent-red)] hover:underline font-medium">{sitoConfig.contatti.email}</a>
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                2. Tipologie di Dati Raccolti
              </h2>
              <p className="body-alt">
                Fra i Dati Personali raccolti da questo Sito, in modo autonomo o tramite terze parti, ci sono:
              </p>
              <ul className="body-alt list-disc pl-6 flex flex-col gap-1 text-[var(--text-secondary)]">
                <li>Dati identificativi e di contatto (Nome Completo, Indirizzo Email, Numero di Telefono).</li>
                <li>Dati di navigazione (Indirizzo IP, dati relativi al browser e al sistema operativo utilizzato).</li>
                <li>Dettagli inseriti volontariamente dall&apos;utente nei moduli di contatto (preferenze sui veicoli, richieste specifiche).</li>
                <li>Cookie e dati di utilizzo per fini statistici.</li>
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                3. Finalità del Trattamento dei Dati
              </h2>
              <p className="body-alt">
                I Dati dell&apos;Utente sono raccolti per consentire al Titolare di fornire il Servizio, adempiere agli obblighi di legge, rispondere a richieste di informazioni o di test drive, inviare offerte commerciali (previo consenso esplicito) e proteggere i propri diritti in sede giudiziaria.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                4. Base Giuridica del Trattamento
              </h2>
              <p className="body-alt">
                Il Titolare tratta Dati Personali relativi all&apos;Utente in caso sussista una delle seguenti condizioni:
              </p>
              <ul className="body-alt list-disc pl-6 flex flex-col gap-1 text-[var(--text-secondary)]">
                <li>L&apos;Utente ha prestato il consenso per una o più finalità specifiche.</li>
                <li>Il trattamento è necessario all&apos;esecuzione di un contratto con l&apos;Utente e/o all&apos;esecuzione di misure precontrattuali.</li>
                <li>Il trattamento è necessario per adempiere a un obbligo legale al quale è soggetto il Titolare.</li>
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                5. Periodo di Conservazione dei Dati
              </h2>
              <p className="body-alt">
                I Dati sono trattati e conservati per il tempo richiesto dalle finalità per le quali sono stati raccolti. I dati personali raccolti per finalità contrattuali saranno conservati per la durata stabilita dalla legge (solitamente 10 anni in materia fiscale e civile). I dati raccolti per finalità di contatto o richieste generiche saranno cancellati dopo 24 mesi dall&apos;ultimo contatto utile.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                6. Diritti dell&apos;Interessato (GDPR)
              </h2>
              <p className="body-alt">
                In conformità con il Regolamento Europeo (GDPR), gli utenti hanno il diritto in qualsiasi momento di:
              </p>
              <ul className="body-alt list-disc pl-6 flex flex-col gap-1 text-[var(--text-secondary)]">
                <li>Revocare il consenso al trattamento in qualsiasi momento.</li>
                <li>Accedere ai propri Dati Personali in possesso del Titolare.</li>
                <li>Verificare e chiedere la rettificazione o la correzione dei Dati.</li>
                <li>Ottenere la limitazione del trattamento o la cancellazione dei Dati (Diritto all&apos;Oblio).</li>
                <li>Ottenere la portabilità dei dati in un formato strutturato e leggibile da dispositivo automatico.</li>
                <li>Opporsi al trattamento per motivi legati alla loro situazione particolare.</li>
              </ul>
              <p className="body-alt mt-2">
                Le richieste vanno rivolte scrivendo all&apos;indirizzo del Titolare o inviando un&apos;email a <a href={`mailto:${sitoConfig.contatti.email}`} className="text-[var(--accent-red)] hover:underline font-medium">{sitoConfig.contatti.email}</a>.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                7. Cookie Policy
              </h2>
              <p className="body-alt">
                Questo Sito fa uso di Cookie per rendere i propri servizi semplici ed efficienti per l&apos;utenza che visiona le pagine. Vengono utilizzati cookie tecnici (necessari al funzionamento del sito) e cookie analitici anonimizzati. L&apos;utente può gestire le preferenze relative ai Cookie direttamente all&apos;interno del proprio browser.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                8. Sicurezza dei Dati
              </h2>
              <p className="body-alt">
                Il Titolare adotta le opportune misure di sicurezza volte ad impedire l&apos;accesso, la divulgazione, la modifica o la distruzione non autorizzate dei Dati Personali tramite protocolli di crittografia (HTTPS) e server protetti a livello hardware e software.
              </p>
            </section>

            <section className="flex flex-col gap-3 border-t border-[var(--glass)] pt-6 mt-6">
              <h2 className="text-2xl font-light text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                9. Contatti e Responsabile della Protezione Dati (DPO)
              </h2>
              <p className="body-alt">
                Per chiarimenti, richieste di esercizio dei diritti o comunicazioni inerenti la riservatezza, è possibile contattare il nostro Responsabile della Protezione dei Dati (DPO) all&apos;indirizzo email:{" "}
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
