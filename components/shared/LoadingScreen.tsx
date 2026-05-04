"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "glitch" | "exit">("loading");
  const hasShown = typeof window !== "undefined" && sessionStorage.getItem("kp-loaded");
  const [show, setShow] = useState(!hasShown);
  const animRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (hasShown) {
      onComplete();
      return;
    }

    // Count up progress
    let current = 0;
    const interval = setInterval(() => {
      const increment = current < 70 ? Math.random() * 5 + 2 : Math.random() * 12 + 5;
      current = Math.min(current + increment, 100);
      setProgress(Math.floor(current));
      if (current >= 100) {
        clearInterval(interval);
        setPhase("glitch");
        animRef.current = setTimeout(() => {
          setPhase("exit");
          setTimeout(() => {
            sessionStorage.setItem("kp-loaded", "1");
            onComplete();
          }, 900);
        }, 600);
      }
    }, 40);

    return () => {
      clearInterval(interval);
      if (animRef.current) clearTimeout(animRef.current);
    };
  }, []);

  if (!show) return null;

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <div className="loading-screen" style={{ pointerEvents: "all" }}>
          {/* KP monogram SVG */}
          <div className="relative flex flex-col items-center gap-8">
            <svg
              width="100"
              height="100"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ overflow: "visible" }}
            >
              <defs>
                <linearGradient id="kpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              {/* Circle */}
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="url(#kpGrad)"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
                style={{
                  animation: "draw-line 1.2s cubic-bezier(0.16,1,0.3,1) 0.1s forwards",
                }}
              />
              {/* K */}
              <text
                x="22"
                y="65"
                fill="url(#kpGrad)"
                fontFamily="Syne, sans-serif"
                fontWeight="800"
                fontSize="42"
                style={{
                  opacity: 0,
                  animation: "fade-in 0.4s ease 0.7s forwards",
                }}
              >
                K
              </text>
              {/* P */}
              <text
                x="55"
                y="65"
                fill="url(#kpGrad)"
                fontFamily="Syne, sans-serif"
                fontWeight="800"
                fontSize="42"
                style={{
                  opacity: 0,
                  animation: "fade-in 0.4s ease 0.9s forwards",
                }}
              >
                P
              </text>
            </svg>

            {/* Name with glitch */}
            <div className="relative">
              <p
                className="font-display font-800 text-2xl tracking-[0.4em] text-slate-100"
                style={{
                  animation:
                    phase === "glitch"
                      ? "glitch-anim 0.5s steps(1) forwards"
                      : undefined,
                }}
              >
                KENISHA P
              </p>
              {/* Glitch layers */}
              {phase === "glitch" && (
                <>
                  <p
                    className="font-display font-800 text-2xl tracking-[0.4em] absolute top-0 left-0 w-full"
                    style={{
                      color: "#06b6d4",
                      animation: "glitch-anim 0.5s steps(1) 0.05s forwards",
                      opacity: 0.7,
                      mixBlendMode: "screen",
                    }}
                  >
                    KENISHA P
                  </p>
                  <p
                    className="font-display font-800 text-2xl tracking-[0.4em] absolute top-0 left-0 w-full"
                    style={{
                      color: "#f43f5e",
                      animation: "glitch-anim 0.5s steps(1) 0.1s forwards",
                      opacity: 0.7,
                      mixBlendMode: "screen",
                    }}
                  >
                    KENISHA P
                  </p>
                </>
              )}
            </div>

            {/* Progress bar */}
            <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
              <motion.div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                  boxShadow: "0 0 8px rgba(6,182,212,0.6)",
                }}
                transition={{ duration: 0.05 }}
              />
            </div>

            {/* Counter */}
            <p
              className="font-mono text-xs text-slate-500 tracking-widest"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {String(progress).padStart(3, "0")}%
            </p>
          </div>
        </div>
      ) : (
        <motion.div
          key="exit"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            pointerEvents: "none",
          }}
        >
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "#050508",
            }}
          />
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: "100%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "#050508",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
