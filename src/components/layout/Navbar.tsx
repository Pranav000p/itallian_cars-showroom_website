"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { sitoConfig } from "@/config/sito.config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/contattaci", label: "Contattaci" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(10, 10, 10, 0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "blur(4px)",
          borderBottom: scrolled ? "1px solid var(--accent-red)" : "1px solid rgba(255, 255, 255, 0.05)",
          boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.5)" : "none",
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="display-text text-3xl font-light tracking-[0.3em] transition-colors duration-300 hover:text-[var(--accent-gold)]"
            style={{ color: "var(--text-primary)" }}>
            VELOCITÀ
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className="mono-text text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:text-[var(--accent-red)]"
                style={{ color: "var(--text-secondary)" }}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${sitoConfig.contatti.telefono}`}
              className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase mono-text transition-all duration-300 hover:bg-[var(--accent-red)] hover:scale-105 active:scale-95"
              style={{
                backgroundColor: "transparent",
                color: "var(--text-primary)",
                border: "1px solid var(--accent-red)",
              }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 256 256" fill="currentColor">
                <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46Z"/>
              </svg>
              {sitoConfig.contatti.telefonoFormattato}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "var(--text-primary)",
                transform: mobileOpen ? "rotate(45deg) translateY(4px)" : "none",
              }} />
            <span className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "var(--text-primary)",
                opacity: mobileOpen ? 0 : 1,
              }} />
            <span className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "var(--text-primary)",
                transform: mobileOpen ? "rotate(-45deg) translateY(-4px)" : "none",
              }} />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80" onClick={() => setMobileOpen(false)} />
            
            {/* Drawer */}
            <motion.div
              className="absolute top-0 right-0 w-72 h-full border-l"
              style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--glass)" }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col gap-8 pt-24 px-8">
                <span className="display-text text-2xl tracking-[0.3em]" style={{ color: "var(--text-primary)" }}>
                  VELOCITÀ
                </span>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="mono-text text-sm tracking-[0.15em] uppercase border-b pb-4 transition-colors duration-200 hover:text-[var(--accent-red)]"
                      style={{ borderColor: "var(--glass)", color: "var(--text-secondary)" }}>
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <a href={`tel:${sitoConfig.contatti.telefono}`}
                  className="text-center py-3 mono-text text-xs tracking-widest uppercase text-white transition-all duration-200 hover:bg-[var(--accent-red)]"
                  style={{ backgroundColor: "transparent", border: "1px solid var(--accent-red)" }}>
                  {sitoConfig.contatti.telefono}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
