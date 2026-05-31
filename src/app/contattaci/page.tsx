"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { sitoConfig } from "@/config/sito.config";
import PageTransition from "@/components/ui/PageTransition";

export default function ContattaciPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefono: "",
    modello: "",
    messaggio: "",
    privacy: false,
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const name = target.name;
    const value = target.type === "checkbox" ? target.checked : target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors when typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.nome.trim()) {
      errors.nome = "Il nome completo è richiesto.";
    }
    if (!formData.email.trim()) {
      errors.email = "L'indirizzo email è richiesto.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Inserisci un indirizzo email valido.";
    }
    if (!formData.privacy) {
      errors.privacy = "È necessario acconsentire al trattamento dei dati.";
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        nome: "",
        email: "",
        telefono: "",
        modello: "",
        messaggio: "",
        privacy: false,
      });
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="pt-28 pb-20 px-6 md:px-16 max-w-7xl mx-auto bg-[#0A0A0A] text-[var(--text-primary)]">
        
        {/* HEADER */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[var(--accent-red)]/5 blur-[90px] pointer-events-none" />

          <p className="mono-text text-xs tracking-[0.3em] uppercase mb-4 text-[var(--accent-red)]">
            Contatti
          </p>
          <h1 className="text-5xl md:text-7xl font-light mb-6 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
            Mettiti in <span className="font-bold italic text-[var(--accent-gold)]">Contatto</span>
          </h1>
          <div className="w-24 h-0.5 mx-auto bg-[var(--accent-red)]" />
        </div>

        {/* SPLIT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
          
          {/* LEFT: FORM PANEL */}
          <div className="lg:col-span-7 bg-[var(--bg-secondary)] border border-[var(--glass)] p-8 md:p-10" style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
            <h2 className="text-2xl md:text-3xl font-light mb-6 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
              Invia un <span className="font-bold italic text-[var(--accent-gold)]">Messaggio</span>
            </h2>
            
            {submitSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 border border-emerald-500 bg-emerald-950/20 text-emerald-300 rounded-lg text-center"
              >
                <svg className="w-12 h-12 text-emerald-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="font-semibold text-lg mb-2 text-white">Inviato con Successo!</h3>
                <p className="body-alt text-sm text-emerald-400/80">
                  Grazie! Il tuo messaggio è stato inviato correttamente. Ti risponderemo entro le prossime 24 ore lavorative.
                </p>
                <button 
                  onClick={() => setSubmitSuccess(false)}
                  className="mt-6 px-8 py-3.5 text-xs tracking-widest uppercase mono-text text-white transition-all duration-300 bg-[var(--accent-red)] hover:brightness-110"
                >
                  Invia un altro messaggio
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Nome */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="nome" className="mono-text text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-medium">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded focus:outline-none transition-all duration-300 bg-[#0C0C0C] text-white ${formErrors.nome ? "border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)]" : "border-[var(--glass)] focus:border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)]"}`}
                    placeholder="Esempio: Alessandro Rossi"
                  />
                  {formErrors.nome && <span className="text-[var(--accent-red)] text-xs mt-1 font-medium">{formErrors.nome}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="mono-text text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-medium">
                    Indirizzo Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded focus:outline-none transition-all duration-300 bg-[#0C0C0C] text-white ${formErrors.email ? "border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)]" : "border-[var(--glass)] focus:border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)]"}`}
                    placeholder="esempio@email.com"
                  />
                  {formErrors.email && <span className="text-[var(--accent-red)] text-xs mt-1 font-medium">{formErrors.email}</span>}
                </div>

                {/* Telefono & Modello Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="telefono" className="mono-text text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-medium">
                      Telefono
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[var(--glass)] rounded focus:outline-none focus:border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)] bg-[#0C0C0C] text-white transition-all duration-300"
                      placeholder="+39 333 1234567"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="modello" className="mono-text text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-medium">
                      Modello di Interesse
                    </label>
                    <select
                      id="modello"
                      name="modello"
                      value={formData.modello}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[var(--glass)] rounded focus:outline-none focus:border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)] bg-[#0C0C0C] text-white transition-all duration-300"
                    >
                      <option value="">Seleziona un modello</option>
                      <option value="Ferrari 296 GTB">Ferrari 296 GTB</option>
                      <option value="Lamborghini Huracán">Lamborghini Huracán</option>
                      <option value="Maserati GranTurismo">Maserati GranTurismo</option>
                      <option value="Alfa Romeo Giulia GTA">Alfa Romeo Giulia GTA</option>
                      <option value="Altro">Altro Modello</option>
                    </select>
                  </div>
                </div>

                {/* Messaggio */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="messaggio" className="mono-text text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-medium">
                    Messaggio
                  </label>
                  <textarea
                    id="messaggio"
                    name="messaggio"
                    rows={4}
                    value={formData.messaggio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[var(--glass)] rounded focus:outline-none focus:border-[var(--accent-red)] focus:ring-1 focus:ring-[var(--accent-red)] bg-[#0C0C0C] text-white transition-all duration-300"
                    placeholder="Scrivi qui la tua richiesta o per prenotare un test drive..."
                  />
                </div>

                {/* Privacy Checkbox */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleInputChange}
                      className="mt-1 h-4 w-4 rounded border-[var(--glass)] bg-[#0C0C0C] text-[var(--accent-red)] focus:ring-[var(--accent-red)]"
                    />
                    <label htmlFor="privacy" className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Acconsento al trattamento dei miei dati personali per le finalità indicate nella{" "}
                      <a href="/privacy-policy" className="text-[var(--accent-red)] hover:underline font-semibold">
                        Privacy Policy
                      </a>{" "}
                      *.
                    </label>
                  </div>
                  {formErrors.privacy && <span className="text-[var(--accent-red)] text-xs mt-1 font-medium">{formErrors.privacy}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 text-xs font-semibold tracking-widest uppercase text-white transition-all duration-300 flex items-center justify-center gap-2 hover:brightness-110 shadow-[0_4px_15px_rgba(212,0,0,0.3)] bg-[var(--accent-red)]"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Invio in corso...
                    </>
                  ) : (
                    "Invia Richiesta"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: CONTACT DETAILS PANEL */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Coordinates Card */}
            <div className="bg-[var(--bg-secondary)] border border-[var(--glass)] p-8" style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              <h2 className="text-2xl font-light mb-6 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                Contatti <span className="font-bold italic text-[var(--accent-gold)]">Diretti</span>
              </h2>
              
              <ul className="flex flex-col gap-6">
                {/* Indirizzo */}
                <li className="flex items-start gap-4">
                  <span className="p-2.5 bg-[#0C0C0C] text-[var(--accent-gold)] border border-[var(--glass)] shrink-0 shadow-[0_0_10px_rgba(212,175,55,0.15)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="mono-text text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-semibold">Showroom Milano</h3>
                    <p className="body-alt text-sm font-medium mt-1.5 leading-relaxed text-[var(--text-primary)]">
                      {sitoConfig.indirizzo.via}<br />
                      {sitoConfig.indirizzo.cap} {sitoConfig.indirizzo.citta} ({sitoConfig.indirizzo.provincia}), {sitoConfig.indirizzo.paese}
                    </p>
                  </div>
                </li>

                {/* Telefono */}
                <li className="flex items-start gap-4">
                  <span className="p-2.5 bg-[#0C0C0C] text-[var(--accent-gold)] border border-[var(--glass)] shrink-0 shadow-[0_0_10px_rgba(212,175,55,0.15)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25V16.14a2.25 2.25 0 00-2.237-2.233l-2.91-1.2a2.25 2.25 0 00-2.61.451m-10.31-9.75a2.9 2.9 0 00-2.778 2.076 29.07 29.07 0 01-1.597 2.006.15.15 0 00-.08.036L4.89 8.28a2.25 2.25 0 01-1.077 1.077L2.25 10.5" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="mono-text text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-semibold">Telefono Ufficio</h3>
                    <a href={`tel:${sitoConfig.contatti.telefono}`} className="body-alt text-sm font-semibold mt-1.5 block text-[var(--accent-red)] hover:underline">
                      {sitoConfig.contatti.telefono}
                    </a>
                  </div>
                </li>

                {/* Email */}
                <li className="flex items-start gap-4">
                  <span className="p-2.5 bg-[#0C0C0C] text-[var(--accent-gold)] border border-[var(--glass)] shrink-0 shadow-[0_0_10px_rgba(212,175,55,0.15)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="mono-text text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-semibold">Email di Contatto</h3>
                    <div className="flex flex-col gap-1 mt-1.5 text-sm text-[var(--text-primary)]">
                      <a href={`mailto:${sitoConfig.contatti.email}`} className="body-alt hover:text-[var(--accent-red)] hover:underline">
                        Informazioni: {sitoConfig.contatti.email}
                      </a>
                      <a href={`mailto:${sitoConfig.contatti.emailVendite}`} className="body-alt hover:text-[var(--accent-red)] hover:underline">
                        Reparto Vendite: {sitoConfig.contatti.emailVendite}
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Hours Card */}
            <div className="bg-[var(--bg-secondary)] border border-[var(--glass)] p-8" style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              <h2 className="text-2xl font-light mb-6 text-[var(--text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                Orari di <span className="font-bold italic text-[var(--accent-gold)]">Apertura</span>
              </h2>
              <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
                <div className="flex justify-between border-b pb-2 border-dashed border-[var(--glass)]">
                  <span>Lunedì – Venerdì</span>
                  <span className="font-medium text-white">{sitoConfig.orari.lunVen.replace("Lun – Ven: ", "")}</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-dashed border-[var(--glass)]">
                  <span>Sabato</span>
                  <span className="font-medium text-white">{sitoConfig.orari.sabato.replace("Sabato: ", "")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Domenica</span>
                  <span className="text-[var(--accent-red)] font-semibold">{sitoConfig.orari.domenica.replace("Domenica: ", "")}</span>
                </div>
              </div>
            </div>

            {/* Map Link / Route redirect Card */}
            <div className="bg-[var(--bg-secondary)] border border-[var(--glass)] p-8 text-center flex flex-col items-center relative overflow-hidden" style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[var(--accent-gold)]/5 blur-[50px] pointer-events-none" />

              <svg className="w-10 h-10 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.446l-6.002-3.001a1.125 1.125 0 00-1.002 0l-6.002 3.001a1.125 1.125 0 01-1.503-1.004V5.705c0-.447.266-.852.682-1.018l6.002-3.001a1.125 1.125 0 011.002 0l6.002 3.001c.416.208.682.613.682 1.06v14.122c0 .3-.165.577-.428.724z" />
              </svg>
              <h3 className="text-xl font-semibold mb-2 text-[var(--accent-gold)]" style={{ fontFamily: "var(--font-heading)" }}>
                Risposta in 24 Ore
              </h3>
              <p className="body-alt text-xs text-[var(--text-secondary)] mb-6 max-w-xs leading-relaxed">
                Garantiamo una risposta qualificata e dedicata per ciascuna richiesta inoltrata entro 24 ore.
              </p>
              <a
                href={sitoConfig.indirizzo.mappaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-[var(--accent-red)] text-white mono-text text-[9px] tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_15px_rgba(212,0,0,0.3)] font-semibold"
              >
                Apri su Google Maps
              </a>
            </div>

          </div>

        </div>

      </div>
    </PageTransition>
  );
}
