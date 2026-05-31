"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const auto = [
  {
    nome: "Ferrari 296 GTB",
    tipo: "Gran Turismo",
    prezzo: "Da €330.000",
    cv: "830 CV",
    speed: "0-100 in 2.9s",
    img: "/images/ferrari-296.png",
    grande: true,
  },
  {
    nome: "Porsche 911 GT3 RS",
    tipo: "Track Sport",
    prezzo: "Da €230.000",
    cv: "525 CV",
    speed: "0-100 in 3.2s",
    img: "/images/porsche-gt3rs.png",
    grande: false,
  },
  {
    nome: "Lamborghini Huracán Evo",
    tipo: "Super Sport",
    prezzo: "Da €260.000",
    cv: "640 CV",
    speed: "0-100 in 3.2s",
    img: "/images/lamborghini-huracan.png",
    grande: false,
  },
  {
    nome: "Fiat 124 Spider",
    tipo: "Roadster Classico",
    prezzo: "Da €35.000",
    cv: "170 CV",
    speed: "0-100 in 6.8s",
    img: "/images/fiat-124-spider.png",
    grande: true,
  },
  {
    nome: "Maserati GranTurismo",
    tipo: "Gran Turismo Lusso",
    prezzo: "Da €175.000",
    cv: "550 CV",
    speed: "0-100 in 3.9s",
    img: "/images/maserati-gt.png",
    grande: false,
  },
  {
    nome: "Pagani Zonda Cinque",
    tipo: "Hypercar",
    prezzo: "€2.100.000",
    cv: "678 CV",
    speed: "0-100 in 3.4s",
    img: "/images/pagani-zonda.jpg",
    grande: true,
  },
  {
    nome: "Alfa Romeo Giulia GTA",
    tipo: "Berlina da Pista",
    prezzo: "Da €165.000",
    cv: "540 CV",
    speed: "0-100 in 3.6s",
    img: "/images/alfa-giulia.png",
    grande: false,
  },
  {
    nome: "Abarth 595 Competizione",
    tipo: "Pocket Rocket",
    prezzo: "Da €38.000",
    cv: "180 CV",
    speed: "0-100 in 6.7s",
    img: "/images/abarth-500.jpg",
    grande: false,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  }),
};

export default function VetrinaAuto() {
  return (
    <section id="vetrina" className="py-44 bg-[#0A0A0A] border-t border-[var(--glass)]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-28 gap-6">
        <div>
          <p className="mono-text text-xs tracking-[0.3em] uppercase mb-3 text-[var(--accent-red)]">
            La Nostra Collezione
          </p>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-heading)" }}>
            Vetrina <span className="font-bold italic text-[var(--accent-gold)]">Esclusiva</span>
          </h2>
        </div>
        <a href="/contattaci" className="mono-text text-xs tracking-widest uppercase pb-1 text-[var(--text-secondary)] hover:text-[var(--accent-red)] border-b border-[var(--glass)] hover:border-[var(--accent-red)] transition-all duration-300">
          Richiedi Informazioni →
        </a>
      </div>

      {/* Masonry Asymmetric Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {auto.map((car, i) => (
          <motion.div
            key={car.nome}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="group relative overflow-hidden cursor-pointer bg-[var(--bg-secondary)] border border-[var(--glass)] hover:border-[var(--accent-red)]/50 transition-all duration-500"
            style={{
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.4)",
            }}
            whileHover={{
              y: -8,
              boxShadow: "0 20px 40px rgba(212, 0, 0, 0.12)",
            }}
          >
            
            {/* Glowing Accent strip on hover */}
            <div className="absolute top-0 left-0 w-[4px] h-full bg-transparent group-hover:bg-[var(--accent-red)] transition-colors duration-300 z-10" />

            {/* Car Image Wrapper — Optimized heights for aspect ratio visibility */}
            <div className={`relative overflow-hidden w-full ${car.grande ? "h-64 sm:h-80 md:h-[380px]" : "h-56 sm:h-72 md:h-[280px]"}`}>
              <Image 
                src={car.img} 
                alt={car.nome} 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw" 
                className="object-cover object-center transition-transform duration-1000 group-hover:scale-105" 
                priority={i < 2}
              />
              
              {/* Luxury dark gradient fade overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] via-transparent to-black/30 z-[1]" />
              
              {/* Premium Price Badge */}
              <span className="absolute top-4 right-4 px-3.5 py-1.5 mono-text text-[10px] tracking-widest uppercase font-semibold text-white bg-[var(--accent-red)] z-[2] shadow-[0_2px_10px_rgba(212,0,0,0.4)]">
                {car.prezzo}
              </span>
            </div>

            {/* Car Info Block */}
            <div className="p-6 md:p-8 relative z-[2]">
              <p className="mono-text text-[10px] tracking-widest uppercase mb-2 text-[var(--accent-gold)] font-medium">
                {car.tipo}
              </p>
              
              <h3 className="text-2xl md:text-3xl font-light mb-5 text-[var(--text-primary)] leading-tight">
                {car.nome}
              </h3>
              
              {/* Car Technical Specs */}
              <div className="flex gap-6 border-t border-[var(--glass)] pt-4">
                <div>
                  <p className="mono-text text-base font-semibold text-[var(--text-primary)]">
                    {car.cv}
                  </p>
                  <p className="mono-text text-[9px] tracking-widest uppercase text-[var(--text-secondary)] mt-0.5">
                    Potenza
                  </p>
                </div>
                
                <div>
                  <p className="mono-text text-base font-semibold text-[var(--text-primary)]">
                    {car.speed}
                  </p>
                  <p className="mono-text text-[9px] tracking-widest uppercase text-[var(--text-secondary)] mt-0.5">
                    0-100 KM/H
                  </p>
                </div>
                
                {/* Discovery button link */}
                <div className="ml-auto self-end">
                  <span className="mono-text text-[10px] tracking-widest uppercase text-[var(--accent-red)] font-semibold border-b border-[var(--accent-red)] pb-0.5 group-hover:text-white group-hover:border-white transition-all duration-300">
                    Configura →
                  </span>
                </div>
              </div>
            </div>
            
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
