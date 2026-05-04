"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star, ArrowUpRight } from "lucide-react";
import { projects, filterTabs, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, { bg: string; text: string; glow: string }> = {
  violet: { bg: "rgba(124,58,237,0.12)", text: "#a78bfa", glow: "rgba(124,58,237,0.3)" },
  cyan: { bg: "rgba(6,182,212,0.12)", text: "#22d3ee", glow: "rgba(6,182,212,0.3)" },
  rose: { bg: "rgba(244,63,94,0.12)", text: "#fb7185", glow: "rgba(244,63,94,0.3)" },
};

const CARD_BORDERS = [
  "linear-gradient(135deg, #7c3aed, #06b6d4)",
  "linear-gradient(135deg, #06b6d4, #22d3ee)",
  "linear-gradient(135deg, #7c3aed, #f43f5e)",
  "linear-gradient(135deg, #f43f5e, #7c3aed)",
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [tilted, setTilted] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const statusStyle = STATUS_COLORS[project.statusColor] || STATUS_COLORS.violet;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilted({ x: dy * -8, y: dx * 8 });
  };

  const resetTilt = () => setTilted({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, rotateX: tilted.x, rotateY: tilted.y }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="group relative"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      <div
        className="relative rounded-2xl overflow-hidden holographic"
        style={{
          background: "rgba(13,13,20,0.8)",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          transition: "box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Gradient top border */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: CARD_BORDERS[index % CARD_BORDERS.length] }}
        />

        {/* Background gradient */}
        <div
          className={cn("absolute inset-0 opacity-10 pointer-events-none", project.gradient)}
          style={{ background: `radial-gradient(circle at 30% 20%, ${CARD_BORDERS[index % CARD_BORDERS.length]})` }}
        />

        <div className="relative p-6 flex flex-col gap-4 h-full">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              {project.featured && (
                <span
                  className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(124,58,237,0.15)", color: "#a78bfa" }}
                >
                  <Star size={9} className="fill-violet-400" /> Featured
                </span>
              )}
              <span
                className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                style={{ background: statusStyle.bg, color: statusStyle.text }}
              >
                {project.status}
              </span>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                  aria-label="GitHub"
                >
                  <Github size={14} />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                  aria-label="Live Demo"
                >
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Title */}
          <div>
            <h3 className="font-display font-700 text-white text-xl mb-1 group-hover:gradient-text transition-all duration-300">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-slate-500">{project.subtitle}</p>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-0.5 rounded-full text-slate-500"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="text-[10px] font-mono text-slate-600">
                +{project.tech.length - 5}
              </span>
            )}
          </div>

          {/* Category tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-2.5 py-1 rounded-full"
                style={{ background: "rgba(124,58,237,0.08)", color: "#8b5cf6", border: "1px solid rgba(124,58,237,0.15)" }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Hover overlay — view project */}
          <div
            className="absolute inset-x-0 bottom-0 flex items-center justify-center py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ background: "linear-gradient(to top, rgba(5,5,8,0.95) 0%, transparent 100%)" }}
          >
            <a
              href={project.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-white"
              data-cursor="View"
            >
              View Project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="projects" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div
        className="absolute right-0 bottom-1/4 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(244,63,94,0.4) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="section-label mb-3">// 03 — Projects</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="section-title text-white">
              Work that
              <br />
              <span className="gradient-text">Ships.</span>
            </h2>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200"
                  style={{
                    color: activeFilter === tab ? "#fff" : "#64748b",
                    background:
                      activeFilter === tab
                        ? "rgba(124,58,237,0.2)"
                        : "rgba(255,255,255,0.04)",
                    border: `1px solid ${activeFilter === tab ? "rgba(124,58,237,0.4)" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects grid — bento-style */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid md:grid-cols-2 xl:grid-cols-2 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-600 font-mono">
            No projects in this category yet — check back soon.
          </div>
        )}
      </div>
    </section>
  );
}
