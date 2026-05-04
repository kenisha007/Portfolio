"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight, ChevronDown } from "lucide-react";
import { personalInfo, stats } from "@/lib/data";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import MagneticButton from "@/components/shared/MagneticButton";

import NeuralNetwork from "@/components/three/NeuralNetwork";

const ROLES = personalInfo.roles;

function TypewriterText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const current = ROLES[roleIndex];

    if (!isDeleting && displayText === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
      return;
    }

    const speed = isDeleting ? 45 : 75;
    timeoutRef.current = setTimeout(() => {
      setDisplayText(
        isDeleting ? current.slice(0, displayText.length - 1) : current.slice(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeoutRef.current);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <span
      className="inline-flex items-center"
      style={{ color: "var(--accent-cyan)" }}
    >
      <span className="font-mono text-lg md:text-xl lg:text-2xl">{displayText}</span>
      <span className="typewriter-cursor" />
    </span>
  );
}

function NameReveal() {
  const name = "Kenisha P";
  return (
    <h1 className="font-display font-800 leading-none tracking-tighter text-white">
      {name.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 60, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: 0.5 + i * 0.05,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ display: "inline-block", perspective: "800px" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </h1>
  );
}

function StatsRow() {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <div ref={ref} className="flex items-center gap-8 pt-2">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.4 + i * 0.1, duration: 0.5 }}
          className="flex flex-col"
        >
          <span className="font-display font-800 text-2xl md:text-3xl gradient-text">
            {inView ? (
              <CountUp end={stat.value} duration={2.5} delay={1.4 + i * 0.1} />
            ) : (
              "0"
            )}
            {stat.suffix}
          </span>
          <span className="text-xs text-slate-500 font-mono mt-0.5 whitespace-nowrap">
            {stat.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);

  const scrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background radial + particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "glow-pulse 6s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "glow-pulse 8s ease-in-out infinite 2s",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="max-w-7xl mx-auto px-6 pt-24 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center"
      >
        {/* Left — Text */}
        <div className="flex flex-col gap-6 lg:gap-8 z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex items-center gap-2 w-fit"
          >
            <div
              className="flex items-center gap-2.5 px-4 py-2 rounded-full text-sm font-medium text-slate-300"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: "#22c55e",
                  boxShadow: "0 0 8px #22c55e",
                  animation: "pulse-dot 2s ease-in-out infinite",
                }}
              />
              <span>Available for Opportunities</span>
            </div>
          </motion.div>

          {/* Name */}
          <div
            className="text-[clamp(3.5rem,8vw,6.5rem)]"
            style={{ perspective: "800px" }}
          >
            <NameReveal />
          </div>

          {/* Role typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            className="h-8"
          >
            <TypewriterText />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Stats */}
          <StatsRow />

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            <MagneticButton
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm group"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                boxShadow: "0 0 30px rgba(124,58,237,0.35)",
              }}
            >
              View My Work
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            <MagneticButton
              onClick={() => window.open(personalInfo.resumeUrl, "_blank")}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-slate-300 font-semibold text-sm group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </MagneticButton>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: Github, href: personalInfo.github, label: "GitHub", tooltip: "GitHub" },
              { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn", tooltip: "LinkedIn" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email", tooltip: "Email" },
            ].map(({ icon: Icon, href, label, tooltip }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="relative w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-violet-400 transition-colors group"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
                title={tooltip}
              >
                <Icon size={17} />
                {/* Glow on hover */}
                <span
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ boxShadow: "0 0 20px rgba(124,58,237,0.3)" }}
                />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right — 3D Neural Network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[480px] lg:h-[600px]"
        >
          {/* Glow rings */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
            style={{
              border: "1px solid rgba(124,58,237,0.15)",
              animation: "orbit 20s linear infinite",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
            style={{
              border: "1px solid rgba(6,182,212,0.1)",
              animation: "orbit 30s linear infinite reverse",
            }}
          />

          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div
                  className="w-32 h-32 rounded-full border border-violet-500/30"
                  style={{ animation: "pulse 2s ease-in-out infinite" }}
                />
              </div>
            }
          >
            <NeuralNetwork />
          </Suspense>
        </motion.div>
      </motion.div>

      {/* Scroll down indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono tracking-widest uppercase text-slate-600">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
