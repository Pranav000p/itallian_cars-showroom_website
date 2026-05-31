"use client";
import { motion } from "framer-motion";

const marchi = [
  "Ferrari", "·", "Lamborghini", "·", "Maserati", "·",
  "Alfa Romeo", "·", "Bugatti", "·", "Pagani", "·",
  "Lancia", "·", "Abarth", "·"
];

export default function MarqueeStrip() {
  const items = [...marchi, ...marchi];

  return (
    <div className="overflow-hidden py-5 border-y border-[var(--glass)]" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
        {items.map((item, i) => (
          <span key={i}
            className={`display-text text-2xl tracking-[0.15em] px-8 uppercase ${item === "·" ? "" : "hover:text-[var(--accent-gold)] cursor-default transition-all duration-300 hover:scale-105"}`}
            style={{ color: item === "·" ? "var(--accent-red)" : "var(--text-primary)" }}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
