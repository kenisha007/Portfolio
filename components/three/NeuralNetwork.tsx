"use client";
import { useEffect, useRef, useState } from "react";

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
  color: string;
  radius: number;
  speed: number;
  phase: number;
}

const NODES: Node[] = [
  { id: 0,  x: 50, y: 50, label: "AI",       color: "#7c3aed", radius: 14, speed: 0.9, phase: 0 },
  { id: 1,  x: 78, y: 22, label: "Python",   color: "#06b6d4", radius: 9,  speed: 1.1, phase: 1.2 },
  { id: 2,  x: 22, y: 28, label: "CV",       color: "#8b5cf6", radius: 10, speed: 0.8, phase: 2.4 },
  { id: 3,  x: 75, y: 75, label: "PyTorch",  color: "#06b6d4", radius: 11, speed: 1.0, phase: 0.8 },
  { id: 4,  x: 22, y: 72, label: "OpenCV",   color: "#7c3aed", radius: 9,  speed: 1.2, phase: 1.6 },
  { id: 5,  x: 88, y: 50, label: "React",    color: "#f43f5e", radius: 8,  speed: 0.7, phase: 3.1 },
  { id: 6,  x: 12, y: 50, label: "FastAPI",  color: "#22d3ee", radius: 8,  speed: 1.3, phase: 0.4 },
  { id: 7,  x: 50, y: 12, label: "YOLO",     color: "#06b6d4", radius: 9,  speed: 0.9, phase: 2.0 },
  { id: 8,  x: 50, y: 88, label: "NLP",      color: "#8b5cf6", radius: 9,  speed: 1.1, phase: 2.8 },
  { id: 9,  x: 65, y: 36, label: "AWS",      color: "#fbbf24", radius: 7,  speed: 1.4, phase: 1.0 },
  { id: 10, x: 35, y: 64, label: "Docker",   color: "#22d3ee", radius: 7,  speed: 0.8, phase: 3.5 },
  { id: 11, x: 36, y: 36, label: "LangChain",color: "#7c3aed", radius: 8,  speed: 1.0, phase: 0.6 },
];

const EDGES = [
  [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,11],
  [1,3],[1,9],[2,11],[2,4],[3,5],[4,10],[7,9],[8,10],[6,10],[11,7],[9,3],
];

export default function NeuralNetwork() {
  const [tick, setTick] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(Date.now());
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animate = () => {
      setTick((Date.now() - startRef.current) / 1000);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const tiltX = (mouseRef.current.y - 0.5) * -12;
  const tiltY = (mouseRef.current.x - 0.5) * 12;

  const animatedNodes = NODES.map((n) => ({
    ...n,
    ax: n.x + Math.sin(tick * n.speed + n.phase) * 2.2,
    ay: n.y + Math.cos(tick * n.speed * 0.7 + n.phase) * 2.2,
    pulse: 1 + Math.sin(tick * 2 + n.phase) * 0.18,
    opacity: 0.6 + Math.sin(tick * 1.5 + n.phase) * 0.4,
  }));

  return (
    <div ref={containerRef} className="w-full h-full select-none" style={{ minHeight: 400 }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transform: `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transition: "transform 0.1s linear",
        }}
      >
        <defs>
          {NODES.map((n) => (
            <radialGradient key={`grad-${n.id}`} id={`ng-${n.id}`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.25" />
              <stop offset="100%" stopColor={n.color} stopOpacity="1" />
            </radialGradient>
          ))}
          <filter id="blur-soft" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <filter id="blur-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Orbit rings around center */}
        {[18, 28, 40].map((r, i) => (
          <circle
            key={`orbit-${i}`}
            cx={animatedNodes[0].ax}
            cy={animatedNodes[0].ay}
            r={r}
            fill="none"
            stroke={i === 0 ? "rgba(124,58,237,0.12)" : i === 1 ? "rgba(6,182,212,0.08)" : "rgba(255,255,255,0.04)"}
            strokeWidth="0.3"
            strokeDasharray={i === 1 ? "1 2" : undefined}
          />
        ))}

        {/* Edges */}
        {EDGES.map(([from, to], i) => {
          const a = animatedNodes[from];
          const b = animatedNodes[to];
          const edgeOpacity = 0.1 + Math.sin(tick * 0.8 + i * 0.4) * 0.07;
          const isCentral = from === 0 || to === 0;
          return (
            <line
              key={`edge-${i}`}
              x1={a.ax} y1={a.ay}
              x2={b.ax} y2={b.ay}
              stroke={isCentral ? "rgba(124,58,237,0.35)" : "rgba(100,116,139,0.22)"}
              strokeWidth="0.25"
              opacity={edgeOpacity + (isCentral ? 0.12 : 0)}
            />
          );
        })}

        {/* Signal pulses travelling along edges */}
        {EDGES.slice(0, 7).map(([from, to], i) => {
          const a = animatedNodes[from];
          const b = animatedNodes[to];
          const t = ((tick * 0.4 + i * 0.18) % 1);
          const px = a.ax + (b.ax - a.ax) * t;
          const py = a.ay + (b.ay - a.ay) * t;
          const col = animatedNodes[from === 0 ? to : from].color;
          return (
            <circle
              key={`pulse-${i}`}
              cx={px} cy={py}
              r="0.6"
              fill={col}
              opacity={0.7 * Math.sin(Math.PI * t)}
              filter="url(#blur-glow)"
            />
          );
        })}

        {/* Nodes */}
        {animatedNodes.map((n) => (
          <g key={`node-${n.id}`} transform={`translate(${n.ax},${n.ay})`}>
            {/* Glow halo */}
            <circle r={n.radius * n.pulse * 2} fill={n.color} opacity={0.06} filter="url(#blur-soft)" />
            {/* Outer ring */}
            <circle r={n.radius * n.pulse * 1.35} fill="none" stroke={n.color} strokeWidth="0.18" opacity={n.opacity * 0.35} />
            {/* Core */}
            <circle r={n.radius * n.pulse} fill={`url(#ng-${n.id})`} opacity={0.92} />
            {/* Specular highlight */}
            <ellipse
              cx={-n.radius * 0.25 * n.pulse}
              cy={-n.radius * 0.28 * n.pulse}
              rx={n.radius * 0.22 * n.pulse}
              ry={n.radius * 0.14 * n.pulse}
              fill="rgba(255,255,255,0.3)"
              opacity={0.6}
            />
            {/* Label */}
            {n.id !== 0 && (
              <text
                y={n.radius * n.pulse + 3}
                textAnchor="middle"
                fontSize="2.8"
                fontFamily="'Courier New', monospace"
                fill="#94a3b8"
                opacity={0.75}
              >
                {n.label}
              </text>
            )}
            {n.id === 0 && (
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="5"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fill="#f1f5f9"
                opacity={0.95}
              >
                AI
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
