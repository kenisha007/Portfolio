"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { skillsData, radarData, type Skill, type SkillLevel } from "@/lib/data";

const LEVEL_COLORS: Record<SkillLevel, string> = {
  Expert: "#22c55e",
  Advanced: "#06b6d4",
  Familiar: "#8b5cf6",
};

const LEVEL_BG: Record<SkillLevel, string> = {
  Expert: "rgba(34,197,94,0.12)",
  Advanced: "rgba(6,182,212,0.12)",
  Familiar: "rgba(139,92,246,0.12)",
};

function SkillChip({ skill, index }: { skill: Skill; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="skill-chip cursor-default"
      style={{
        background: hovered ? "rgba(124,58,237,0.1)" : undefined,
      }}
    >
      <span className="text-base" role="img" aria-hidden>{skill.icon}</span>
      <div className="flex flex-col">
        <span className="text-slate-200 text-xs font-medium">{skill.name}</span>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="text-slate-500 text-[10px] leading-relaxed mt-0.5 max-w-[160px]"
          >
            {skill.description}
          </motion.span>
        )}
      </div>
      <span
        className="ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded-full whitespace-nowrap"
        style={{
          color: LEVEL_COLORS[skill.level],
          background: LEVEL_BG[skill.level],
        }}
      >
        {skill.level}
      </span>
    </motion.div>
  );
}

function TechRadar() {
  const cx = 160;
  const cy = 160;
  const maxR = 120;
  const levels = 5;
  const n = radarData.length;

  const angleStep = (2 * Math.PI) / n;
  const getPoint = (index: number, value: number) => {
    const angle = index * angleStep - Math.PI / 2;
    const r = (value / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  // Polygon path
  const polygonPoints = radarData
    .map((d, i) => {
      const p = getPoint(i, d.value);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg width="320" height="320" viewBox="0 0 320 320">
        <defs>
          <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
          </radialGradient>
          {/* Radar sweep */}
          <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Concentric circles */}
        {Array.from({ length: levels }).map((_, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={(maxR / levels) * (i + 1)}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}

        {/* Axes */}
        {radarData.map((_, i) => {
          const p = getPoint(i, 100);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={polygonPoints}
          fill="url(#radarGrad)"
          stroke="url(#sweepGrad)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 8px rgba(124,58,237,0.4))" }}
        />

        {/* Data points */}
        {radarData.map((d, i) => {
          const p = getPoint(i, d.value);
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={4}
              fill="#7c3aed"
              stroke="#050508"
              strokeWidth="2"
              style={{ filter: "drop-shadow(0 0 4px rgba(124,58,237,0.8))" }}
            />
          );
        })}

        {/* Labels */}
        {radarData.map((d, i) => {
          const p = getPoint(i, 130);
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="10"
              fontFamily="var(--font-jetbrains-mono)"
              fill="rgba(148,163,184,0.8)"
            >
              {d.axis}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

const TABS = Object.keys(skillsData);

export default function Skills() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section id="skills" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)",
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
          <p className="section-label mb-3">// 02 — Skills</p>
          <h2 className="section-title text-white">
            Technical
            <br />
            <span className="gradient-text">Arsenal.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-12">
          {/* Left — Tabs + chips */}
          <div>
            {/* Tab Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
                  style={{
                    color: activeTab === tab ? "#fff" : "#64748b",
                    background:
                      activeTab === tab
                        ? "linear-gradient(135deg, #7c3aed, #06b6d4)"
                        : "rgba(255,255,255,0.04)",
                    border:
                      activeTab === tab
                        ? "none"
                        : "1px solid rgba(255,255,255,0.07)",
                    boxShadow:
                      activeTab === tab
                        ? "0 0 20px rgba(124,58,237,0.3)"
                        : "none",
                  }}
                >
                  {tab}
                </button>
              ))}
            </motion.div>

            {/* Skill Chips */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                {skillsData[activeTab]?.map((skill, i) => (
                  <SkillChip key={skill.name} skill={skill} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — Tech Radar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="glass-card rounded-3xl p-6 flex flex-col items-center"
          >
            <p className="section-label mb-4">Tech Radar</p>
            <TechRadar />
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {radarData.map((d) => (
                <span
                  key={d.axis}
                  className="text-[10px] font-mono text-slate-500 px-2 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  {d.axis}: {d.value}%
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
