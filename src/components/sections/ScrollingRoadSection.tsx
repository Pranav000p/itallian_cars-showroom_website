"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const parole = ["Velocità", "Potenza", "Eleganza"];

// Pre-computed deterministic values to avoid hydration mismatch from Math.random()
const speedLineData = [
  { width: 39, marginLeft: 11 },
  { width: 58, marginLeft: 6  },
  { width: 35, marginLeft: 3  },
  { width: 48, marginLeft: 8  },
  { width: 52, marginLeft: 18 },
  { width: 30, marginLeft: 1  },
  { width: 44, marginLeft: 15 },
  { width: 62, marginLeft: 2  },
  { width: 38, marginLeft: 9  },
  { width: 47, marginLeft: 14 },
  { width: 31, marginLeft: 17 },
  { width: 55, marginLeft: 12 },
];

export default function ScrollingRoadSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);
  const word3Ref = useRef<HTMLSpanElement>(null);
  const wordRefs = [word1Ref, word2Ref, word3Ref];

  useEffect(() => {
    // GSAP context scope
    const ctx = gsap.context(() => {
      // Master timeline driven by scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=250%", // pins for 2.5x screen height
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 1. Road scale/perspective progression
      tl.fromTo(
        roadRef.current,
        { scaleY: 0.4, opacity: 0.15 },
        { scaleY: 1.5, opacity: 1, ease: "none" },
        0
      );

      // 2. Dash line scrolling down
      tl.to(
        laneRef.current,
        { backgroundPositionY: "300px", ease: "none" },
        0
      );

      // 3. Car moves into place and stays centered
      tl.fromTo(
        carRef.current,
        { scale: 0.7, opacity: 0, y: 50 },
        { scale: 1.05, opacity: 1, y: 0, ease: "power2.out" },
        0
      ).to(
        carRef.current,
        { scale: 0.9, opacity: 0.7, ease: "power2.in" },
        0.85
      );

      // 4. Sequential typography fades
      wordRefs.forEach((ref, i) => {
        tl.fromTo(
          ref.current,
          { opacity: 0, y: 40, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" },
          i * 0.3
        ).to(
          ref.current,
          { opacity: 0, y: -40, scale: 1.1, duration: 0.3, ease: "power3.in" },
          i * 0.3 + 0.28
        );
      });

      // 5. Ambient speed streaks
      tl.fromTo(
        ".speed-line",
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 0.4,
          stagger: 0.05,
          ease: "power2.out",
          duration: 0.35,
        },
        0.1
      ).to(
        ".speed-line",
        { scaleX: 0, opacity: 0, stagger: 0.03, ease: "power2.in", duration: 0.3 },
        0.8
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative overflow-hidden w-full flex items-center justify-center bg-[#0A0A0A]"
      style={{ height: "100vh" }}
    >
      {/* Cinematic grid overlay and dark filter */}
      <div className="absolute inset-0 pointer-events-none marble-texture opacity-10 z-[2]" />
      
      {/* Vignette mask around viewport */}
      <div className="absolute inset-0 pointer-events-none z-[2]" 
        style={{
          background: "radial-gradient(circle at center, transparent 30%, rgba(10, 10, 10, 0.95) 90%)"
        }}
      />

      {/* Travertine Top/Bottom Borders */}
      <div className="absolute top-0 inset-x-0 h-px bg-[var(--glass)] z-[3]" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-[var(--glass)] z-[3]" />

      {/* ── ROAD perspective wedge ── */}
      <div
        className="absolute inset-x-0 bottom-0 h-[80%] flex items-end justify-center z-[1]"
        style={{ perspective: "500px", perspectiveOrigin: "50% 30%" }}
      >
        <div
          ref={roadRef}
          className="relative w-[80vw] h-[85%] origin-bottom"
          style={{
            transform: "rotateX(60deg)",
            backgroundColor: "#111111",
            borderLeft: "2px solid rgba(255,255,255,0.08)",
            borderRight: "2px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 100px rgba(0, 0, 0, 0.9)",
          }}
        >
          {/* Reflective wet finish overlay */}
          <div className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, transparent 40%, transparent 80%, rgba(10,10,10,0.95) 100%)",
            }}
          />

          {/* Lane dividers (gold dashes) animated in backgroundPositionY */}
          <div
            ref={laneRef}
            className="absolute inset-0"
            style={{
              backgroundImage: "repeating-linear-gradient(to bottom, transparent 0px, transparent 40px, var(--accent-gold) 40px, var(--accent-gold) 80px)",
              backgroundSize: "4px 80px",
              backgroundRepeat: "repeat-y",
              backgroundPositionX: "50%",
              backgroundPositionY: "0px",
              width: "4px",
              left: "50%",
              transform: "translateX(-50%)",
              opacity: 0.6,
            }}
          />
        </div>
      </div>

      {/* ── SPEED LINES ── glowing linear streaks */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-4 px-[12%] z-[2]">
        {speedLineData.map((line, i) => (
          <div
            key={i}
            className="speed-line h-[1px] origin-left"
            style={{
              width: `${line.width}%`,
              marginLeft: `${line.marginLeft}%`,
              backgroundColor: i % 2 === 0 ? "var(--accent-red)" : "var(--accent-gold)",
              opacity: 0,
              boxShadow: i % 2 === 0 ? "0 0 8px var(--accent-red)" : "0 0 8px var(--accent-gold)",
            }}
          />
        ))}
      </div>

      {/* ── SPORT CAR SILHOUETTE ── centered SVG wireframe */}
      <div
        ref={carRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-[3]"
        style={{ opacity: 0 }}
      >
        <svg
          viewBox="0 0 500 200"
          className="w-[340px] sm:w-[480px] md:w-[600px] drop-shadow-[0_10px_35px_rgba(212,0,0,0.25)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Aerodynamic rear carbon diffuser and underfloor */}
          <path
            d="M 20 150 Q 40 150 50 135 L 110 80 Q 150 45 220 40 L 320 38 Q 380 38 420 80 L 460 135 Q 475 150 490 150 L 490 170 Q 460 180 420 180 Q 395 160 370 160 Q 345 180 310 180 L 190 180 Q 155 180 130 160 Q 105 160 80 180 Q 40 180 20 170 Z"
            fill="#080808"
            stroke="var(--accent-red)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Sleek roof canopy curve */}
          <path
            d="M 200 82 L 240 50 L 310 48 L 340 82 Z"
            fill="rgba(212,0,0,0.06)"
            stroke="var(--accent-gold)"
            strokeWidth="1.5"
          />
          <path
            d="M 125 82 L 160 52 L 195 82 Z"
            fill="rgba(212,0,0,0.06)"
            stroke="var(--accent-gold)"
            strokeWidth="1.5"
          />
          {/* Wheel Hubs with golden rim design */}
          <circle cx="105" cy="170" r="22" fill="#0c0c0c" stroke="var(--accent-gold)" strokeWidth="3" />
          <circle cx="105" cy="170" r="10" fill="#151515" stroke="var(--accent-red)" strokeWidth="1" />
          <circle cx="355" cy="170" r="22" fill="#0c0c0c" stroke="var(--accent-gold)" strokeWidth="3" />
          <circle cx="355" cy="170" r="10" fill="#151515" stroke="var(--accent-red)" strokeWidth="1" />
          
          {/* Headlights and glowing taillights */}
          <ellipse cx="462" cy="130" rx="8" ry="4" fill="#ffffff" opacity="0.95" />
          <ellipse cx="28" cy="130" rx="6" ry="3" fill="var(--accent-red)" opacity="0.95" />
        </svg>
      </div>

      {/* ── WORDS SEQUENCE OVERLAYS ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[4]">
        {parole.map((parola, i) => {
          const refs = [word1Ref, word2Ref, word3Ref];
          return (
            <span
              key={parola}
              ref={refs[i]}
              className="absolute display-text font-black tracking-[0.2em] uppercase"
              style={{
                fontSize: "clamp(3.5rem, 11vw, 8rem)",
                color: "var(--text-primary)",
                opacity: 0,
                mixBlendMode: "overlay",
                textShadow: "0 0 50px rgba(212,0,0,0.5)",
              }}
            >
              {parola}
            </span>
          );
        })}
      </div>

      {/* ── INSTRUCTIONS HUD OVERLAY ── */}
      <div className="absolute bottom-10 left-12 z-[5] hidden md:block">
        <p className="mono-text text-[9px] tracking-[0.25em] text-[var(--accent-gold)]">GSAP SCROLLTRIGGER ENGINE</p>
        <p className="mono-text text-[10px] text-[var(--text-secondary)] mt-0.5">ESTREMA · POTENZA · ELEGANZA</p>
      </div>
    </div>
  );
}
