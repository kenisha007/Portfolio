"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, philosophyCards } from "@/lib/data";

function BrainVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[340px]">
      {/* Outer rings */}
      {[120, 170, 220].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: size,
            height: size,
            border: `1px solid rgba(${i === 0 ? "124,58,237" : i === 1 ? "6,182,212" : "251,113,133"},${0.3 - i * 0.05})`,
            animation: `orbit ${14 + i * 6}s linear infinite ${i % 2 === 1 ? "reverse" : ""}`,
          }}
        >
          {/* Orbiting dot */}
          <div
            style={{
              position: "absolute",
              top: -4,
              left: "50%",
              transform: "translateX(-50%)",
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: i === 0 ? "#8b5cf6" : i === 1 ? "#06b6d4" : "#fb7185",
              boxShadow: `0 0 10px ${i === 0 ? "#8b5cf6" : i === 1 ? "#06b6d4" : "#fb7185"}`,
            }}
          />
        </div>
      ))}

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-[1px] pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.5), transparent)",
          animation: "scan 4s linear infinite",
          top: 0,
        }}
      />

      {/* Center badge */}
      <div
        className="relative z-10 w-28 h-28 rounded-full flex items-center justify-center"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, rgba(5,5,8,0.9) 70%)",
          border: "1px solid rgba(124,58,237,0.4)",
          boxShadow: "0 0 40px rgba(124,58,237,0.3), inset 0 0 30px rgba(124,58,237,0.1)",
        }}
      >
        <span
          className="font-display font-800 text-4xl gradient-text"
        >
          KP
        </span>
      </div>
    </div>
  );
}

function PhilosophyCard({ card, index }: { card: typeof philosophyCards[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="holographic glass-card p-5 rounded-2xl group hover:border-violet-500/20 transition-all duration-300"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="flex items-start gap-4">
        <span className="text-2xl" role="img">{card.icon}</span>
        <div>
          <h4 className="font-display font-700 text-white text-sm mb-1">{card.title}</h4>
          <p className="text-slate-500 text-xs leading-relaxed font-mono">{card.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 relative">
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.5) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="section-label mb-3">// 01 — About</p>
          <h2 className="section-title text-white">
            The mind behind
            <br />
            <span className="gradient-text">the machine.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <div className="space-y-6">
            {personalInfo.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className={`leading-relaxed ${
                  i === 0
                    ? "text-lg text-slate-300"
                    : "text-slate-400 text-base"
                }`}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Location tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex items-center gap-2 pt-2"
            >
              <span className="text-slate-600">—</span>
              <span className="font-mono text-sm text-slate-500">
                📍 {personalInfo.location}
              </span>
            </motion.div>

            {/* Philosophy cards */}
            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {philosophyCards.map((card, i) => (
                <PhilosophyCard key={card.title} card={card} index={i} />
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{
                background: "rgba(13,13,20,0.6)",
                border: "1px solid rgba(255,255,255,0.05)",
                backdropFilter: "blur(20px)",
              }}
            >
              <BrainVisual />

              {/* Stats overlay */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  
                  { value: "2+", label: "Hackathons", unit: "" },
                  { value: "8", label: "GitHub Repos", unit: "" },
                ].map((item, i) => (
                  <div key={i} className="text-center py-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <p className="font-display font-800 text-2xl gradient-text">
                      {item.value}<span className="text-sm text-slate-500">{item.unit}</span>
                    </p>
                    <p className="text-xs text-slate-600 font-mono mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
