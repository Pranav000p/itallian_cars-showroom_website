import Link from "next/link";
import { sitoConfig } from "@/config/sito.config";

const colonneLink = [
  { titolo: "Navigazione", links: [
    { label: "Home", href: "/" },
    { label: "Chi Siamo", href: "/chi-siamo" },
    { label: "Contattaci", href: "/contattaci" },
  ]},
];

const socialLinks = [
  { label: "Instagram", href: sitoConfig.social.instagram, icon: "M207.06,78.94A72,72,0,0,0,128,40H96A72,72,0,0,0,24,112v32a72,72,0,0,0,72,72h32a72,72,0,0,0,72-72V112A71.56,71.56,0,0,0,207.06,78.94ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm52-88a12,12,0,1,1,12-12A12,12,0,0,1,180,88Zm-52,24a32,32,0,1,0,32,32A32,32,0,0,0,128,112Z" },
  { label: "Facebook", href: sitoConfig.social.facebook, icon: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z" },
  { label: "YouTube", href: sitoConfig.social.youtube, icon: "M234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C18.32,82.21,16,107.71,16,128s2.32,45.79,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41C237.68,173.79,240,148.29,240,128S237.68,82.21,234.33,69.52Zm-72.11,61.81-48,32A4,4,0,0,1,108,160V96a4,4,0,0,1,6.22-3.33l48,32a4,4,0,0,1,0,6.66Z" },
  { label: "LinkedIn", href: sitoConfig.social.linkedin, icon: "M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z" },
  { label: "X (Twitter)", href: sitoConfig.social.twitter, icon: "M214.75,211.71l-62.6-98.38,73.63-82.16a8,8,0,1,0-11.56-11.06L141.58,107l-50.33-79a8,8,0,0,0-6.75-3.68H40.65A8,8,0,0,0,34,36.42l62.6,98.38L23.31,217.17a8,8,0,1,0,11.56,11.06L108.42,141l50.33,79a8,8,0,0,0,6.75,3.68h43.83A8,8,0,0,0,214.75,211.71Z" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--bg-secondary)", borderTop: "1px solid var(--glass)" }}>
      {/* Red top stripe */}
      <div className="h-[3px] w-full bg-[var(--accent-red)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-36">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20">

          {/* Column 1 — Brand */}
          <div>
            <p className="display-text text-3xl font-light tracking-[0.3em] mb-4 text-[var(--text-primary)]">
              VELOCITÀ
            </p>
            <p className="mono-text text-[10px] tracking-widest uppercase mb-4 text-[var(--accent-gold)] font-medium">
              {sitoConfig.sottotitolo}
            </p>
            <p className="body-alt text-sm leading-relaxed text-[var(--text-secondary)]">
              Dal 1990, sinonimo di passione e perfezione automobilistica italiana nel cuore di Milano.
            </p>
          </div>

          {/* Column 2 — Links */}
          {colonneLink.map((col) => (
            <div key={col.titolo}>
              <p className="mono-text text-[10px] tracking-[0.2em] uppercase mb-6 text-[var(--text-primary)] font-semibold">
                {col.titolo}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className="body-alt text-sm transition-all duration-300 hover:text-[var(--accent-red)] hover:pl-1"
                      style={{ color: "var(--text-secondary)" }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 3 — Contacts (from sitoConfig) */}
          <div>
            <p className="mono-text text-[10px] tracking-[0.2em] uppercase mb-6 text-[var(--text-primary)] font-semibold">
              Contatti
            </p>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" className="mt-0.5 shrink-0" style={{ fill: "var(--accent-gold)" }}>
                  <path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z"/>
                </svg>
                <p className="body-alt text-sm text-[var(--text-secondary)]">
                  {sitoConfig.indirizzo.via},<br />
                  {sitoConfig.indirizzo.cap} {sitoConfig.indirizzo.citta}
                </p>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" style={{ fill: "var(--accent-gold)" }}>
                  <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46Z"/>
                </svg>
                <a href={`tel:${sitoConfig.contatti.telefono}`}
                  className="body-alt text-sm hover:text-[var(--accent-red)] transition-colors"
                  style={{ color: "var(--text-secondary)" }}>
                  {sitoConfig.contatti.telefono}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" style={{ fill: "var(--accent-gold)" }}>
                  <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>
                </svg>
                <a href={`mailto:${sitoConfig.contatti.email}`}
                  className="body-alt text-sm hover:text-[var(--accent-red)] transition-colors"
                  style={{ color: "var(--text-secondary)" }}>
                  {sitoConfig.contatti.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" className="mt-0.5 shrink-0" style={{ fill: "var(--accent-gold)" }}>
                  <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"/>
                </svg>
                <div className="body-alt text-sm text-[var(--text-secondary)]">
                  <p>{sitoConfig.orari.lunVen}</p>
                  <p>{sitoConfig.orari.sabato}</p>
                  <p>{sitoConfig.orari.domenica}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4 — Socials */}
          <div>
            <p className="mono-text text-[10px] tracking-[0.2em] uppercase mb-6 text-[var(--text-primary)] font-semibold">
              Seguici
            </p>
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 256 256"
                    className="transition-colors duration-300 group-hover:fill-[var(--accent-red)]" style={{ fill: "var(--text-secondary)" }}>
                    <path d={icon} />
                  </svg>
                  <span className="body-alt text-sm transition-colors group-hover:text-[var(--accent-red)]"
                    style={{ color: "var(--text-secondary)" }}>
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <hr className="my-20 border-[var(--glass)]" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4">
          <p className="mono-text text-[10px] tracking-wider text-[var(--text-secondary)]">
            © {new Date().getFullYear()} {sitoConfig.nome} S.r.l. — Tutti i diritti riservati
          </p>
          <div className="flex gap-6">
            <Link href="/termini-di-utilizzo"
              className="mono-text text-[10px] tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors">
              Termini di Utilizzo
            </Link>
            <Link href="/privacy-policy"
              className="mono-text text-[10px] tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors">
              Privacy &amp; Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
