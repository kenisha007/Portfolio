"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { achievements, certifications } from "@/lib/data";
import CountUp from "react-countup";
import { Sparkles } from "lucide-react";

const BADGE_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  violet: { bg: "rgba(124,58,237,0.12)", text: "#a78bfa", border: "rgba(124,58,237,0.25)" },
  cyan:   { bg: "rgba(6,182,212,0.12)",  text: "#22d3ee", border: "rgba(6,182,212,0.25)" },
  rose:   { bg: "rgba(244,63,94,0.12)",  text: "#fb7185", border: "rgba(244,63,94,0.25)" },
};

function AchievementCard({ achievement, index }: { achievement: typeof achievements[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const style = BADGE_STYLES[achievement.badgeColor] || BADGE_STYLES.violet;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card holographic rounded-2xl p-6 group relative overflow-hidden"
    >
      {/* Number watermark */}
      <span
        className="absolute -top-4 -right-2 font-display font-800 text-7xl pointer-events-none select-none"
        style={{ color: "rgba(255,255,255,0.025)", letterSpacing: "-0.05em", lineHeight: 1 }}
      >
        {achievement.number}
      </span>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: style.bg, border: `1px solid ${style.border}` }}
          >
            {achievement.icon}
          </div>
          <span
            className="text-xs font-mono px-3 py-1 rounded-full"
            style={{ background: style.bg, color: style.text, border: `1px solid ${style.border}` }}
          >
            {achievement.badge}
          </span>
        </div>

        <div className="mb-1">
          <span className="font-display font-800 text-4xl" style={{ color: style.text }}>
            {inView ? (
              <CountUp
                end={parseInt(achievement.number)}
                duration={1.5}
                delay={index * 0.12}
                formattingFn={(n) => String(n).padStart(2, "0")}
              />
            ) : "00"}
          </span>
        </div>

        <h3 className="font-display font-700 text-white text-base mb-2 leading-snug">
          {achievement.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">{achievement.description}</p>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${style.text}, transparent)` }}
      />
    </motion.div>
  );
}

function CertCard({ cert, index }: { cert: typeof certifications[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex-shrink-0 w-64 glass-card holographic rounded-2xl p-5 group relative overflow-hidden"
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 20%, rgba(124,58,237,0.06) 30%, rgba(6,182,212,0.08) 45%, transparent 60%)",
        }}
      />

      <div className="flex items-start gap-3 relative z-10">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          {cert.providerIcon}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-mono text-slate-500 mb-1">{cert.provider}</p>
          <h4 className="font-display font-600 text-white text-xs leading-snug mb-2">
            {cert.name}
          </h4>
          <span className="text-[10px] font-mono text-slate-600">{cert.date}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section id="achievements" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div
        className="absolute left-1/4 bottom-0 w-[500px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(6,182,212,0.4) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="section-label mb-3">// 05 — Recognition</p>
          <h2 className="section-title text-white">
            Recognition &
            <br />
            <span className="gradient-text">Growth.</span>
          </h2>
        </motion.div>

        {/* Achievements grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {achievements.map((ach, i) => (
            <AchievementCard key={ach.id} achievement={ach} index={i} />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles size={16} className="text-violet-400" />
            <p className="text-sm font-mono text-slate-400 tracking-wide">
              Certifications — Infosys Springboard
            </p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
            {certifications.map((cert, i) => (
              <CertCard key={cert.id} cert={cert} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
