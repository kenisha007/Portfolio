"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { timelineData, type TimelineEntry } from "@/lib/data";
import { cn } from "@/lib/utils";

const TYPE_COLORS: Record<TimelineEntry["type"], { border: string; glow: string; bg: string }> = {
  education: { border: "#7c3aed", glow: "rgba(124,58,237,0.4)", bg: "rgba(124,58,237,0.1)" },
  experience: { border: "#06b6d4", glow: "rgba(6,182,212,0.4)", bg: "rgba(6,182,212,0.1)" },
  achievement: { border: "#f43f5e", glow: "rgba(244,63,94,0.35)", bg: "rgba(244,63,94,0.1)" },
};

function TimelineCard({ entry, index }: { entry: TimelineEntry; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const colors = TYPE_COLORS[entry.type];
  const isLeft = entry.side === "left";

  return (
    <div
      ref={ref}
      className={cn(
        "relative grid md:grid-cols-2 gap-0",
        "mb-8"
      )}
    >
      {/* Left slot */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "md:pr-12 pb-6 md:pb-0",
          !isLeft && "md:order-2 md:pl-12 md:pr-0"
        )}
      >
        {isLeft ? (
          <TimelineCardContent entry={entry} colors={colors} align="right" />
        ) : (
          <div className="md:hidden">
            <TimelineCardContent entry={entry} colors={colors} align="left" />
          </div>
        )}
        {!isLeft && (
          <div className="hidden md:block">
            <TimelineCardContent entry={entry} colors={colors} align="left" />
          </div>
        )}
      </motion.div>

      {/* Center spine node */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center" style={{ top: "1.5rem" }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl z-10 cursor-default"
          style={{
            background: colors.bg,
            border: `2px solid ${colors.border}`,
            boxShadow: `0 0 20px ${colors.glow}`,
          }}
        >
          {entry.icon}
        </motion.div>
      </div>

      {/* Right slot */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "md:pl-12",
          !isLeft && "md:order-1 md:pr-12 md:pl-0"
        )}
      >
        {!isLeft ? (
          <TimelineCardContent entry={entry} colors={colors} align="right" />
        ) : (
          <div className="hidden md:block" />
        )}
        {isLeft && (
          <div className="md:hidden" />
        )}
      </motion.div>
    </div>
  );
}

function TimelineCardContent({
  entry,
  colors,
  align,
}: {
  entry: TimelineEntry;
  colors: { border: string; glow: string; bg: string };
  align: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "glass-card rounded-2xl p-5 holographic relative group transition-all duration-300",
        "hover:border-white/10"
      )}
      style={{
        borderLeft: align === "left" ? `2px solid ${colors.border}` : undefined,
        borderRight: align === "right" ? `2px solid ${colors.border}` : undefined,
      }}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ boxShadow: `inset 0 0 30px ${colors.bg}` }}
      />

      {/* Mobile icon */}
      <div className="md:hidden flex items-center gap-2 mb-3">
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
          style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
        >
          {entry.icon}
        </span>
        <span className="text-xs font-mono" style={{ color: colors.border }}>
          {entry.period}
        </span>
      </div>

      {/* Period — desktop */}
      <p className="hidden md:block text-xs font-mono mb-2" style={{ color: colors.border }}>
        {entry.period}
      </p>

      <h3 className="font-display font-700 text-white text-base mb-0.5 leading-snug">
        {entry.title}
      </h3>
      <p className="text-xs font-mono text-slate-500 mb-3">{entry.organization}</p>
      <p className="text-sm text-slate-400 leading-relaxed">{entry.description}</p>

      {entry.tags && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded-full"
              style={{ background: colors.bg, color: colors.border }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function TimelineSpine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      ref={ref}
      className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 pointer-events-none overflow-hidden"
      style={{ background: "rgba(255,255,255,0.04)" }}
    >
      <motion.div
        className="absolute top-0 left-0 right-0"
        style={{
          height,
          background: "linear-gradient(to bottom, #7c3aed, #06b6d4, #f43f5e)",
          boxShadow: "0 0 8px rgba(124,58,237,0.5)",
        }}
      />
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section id="experience" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-8 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(124,58,237,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="section-label mb-3">// 04 — Journey</p>
          <h2 className="section-title text-white">
            The
            <span className="gradient-text"> Journey.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <TimelineSpine />
          <div className="space-y-4">
            {timelineData.map((entry, i) => (
              <TimelineCard key={entry.id} entry={entry} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
