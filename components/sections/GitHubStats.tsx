"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useGitHubStats } from "@/hooks/useGitHubStats";
import CountUp from "react-countup";
import { GitBranch, Star, GitFork, Code2 } from "lucide-react";

function ContributionHeatmap() {
  const weeks = 52;
  const days = 7;

  // Generate mock contribution data with realistic patterns
  const data = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const seed = (w * 7 + d) * 1234567;
      const rand = ((seed * 16807 + 2147483647) % 2147483647) / 2147483647;
      const isWeekend = d === 0 || d === 6;
      const baseProb = isWeekend ? 0.25 : 0.55;
      if (rand > baseProb) return 0;
      return Math.floor(((rand * 2147483647) % 10) + 1);
    })
  );

  const maxVal = 10;
  const getColor = (val: number) => {
    if (val === 0) return "rgba(255,255,255,0.04)";
    const intensity = val / maxVal;
    if (intensity < 0.25) return "rgba(124,58,237,0.2)";
    if (intensity < 0.5) return "rgba(124,58,237,0.45)";
    if (intensity < 0.75) return "rgba(139,92,246,0.7)";
    return "rgba(167,139,250,0.95)";
  };

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="w-full overflow-x-auto">
      {/* Month labels */}
      <div className="flex mb-1 pl-6" style={{ gap: "3px" }}>
        {months.map((m, i) => (
          <span
            key={m}
            className="text-[9px] font-mono text-slate-600"
            style={{ minWidth: `${(weeks / 12) * 13}px` }}
          >
            {m}
          </span>
        ))}
      </div>

      <div className="flex gap-[3px]">
        {/* Day labels */}
        <div className="flex flex-col gap-[3px] mr-1">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span
              key={i}
              className="text-[9px] font-mono text-slate-700 flex items-center justify-center"
              style={{ width: 10, height: 10 }}
            >
              {i % 2 === 1 ? d : ""}
            </span>
          ))}
        </div>

        {/* Cells */}
        {data.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((val, di) => (
              <motion.div
                key={di}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (wi * 7 + di) * 0.001, duration: 0.2 }}
                whileHover={{
                  scale: 1.6,
                  zIndex: 10,
                  boxShadow: val > 0 ? "0 0 8px rgba(124,58,237,0.8)" : undefined,
                }}
                className="rounded-[2px] cursor-default"
                style={{
                  width: 10,
                  height: 10,
                  background: getColor(val),
                  transition: "background 0.2s",
                }}
                title={`${val} contributions`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1.5 mt-3 justify-end">
        <span className="text-[9px] font-mono text-slate-600">Less</span>
        {[0, 0.25, 0.5, 0.75, 1].map((v, i) => (
          <div
            key={i}
            className="rounded-[2px]"
            style={{
              width: 10,
              height: 10,
              background: getColor(v === 0 ? 0 : Math.ceil(v * 10)),
            }}
          />
        ))}
        <span className="text-[9px] font-mono text-slate-600">More</span>
      </div>
    </div>
  );
}

function LanguageDonut({ stats }: { stats: Record<string, number> }) {
  const entries = Object.entries(stats).slice(0, 5);
  const colors = ["#7c3aed", "#06b6d4", "#f43f5e", "#22c55e", "#fbbf24"];

  let cumulativePercent = 0;
  const segments = entries.map(([lang, pct], i) => {
    const startPercent = cumulativePercent;
    cumulativePercent += pct;
    return { lang, pct, startPercent, color: colors[i] };
  });

  const circumference = 2 * Math.PI * 54;

  return (
    <div className="flex items-center gap-6">
      {/* SVG donut */}
      <div className="relative flex-shrink-0">
        <svg width="130" height="130" viewBox="0 0 130 130">
          <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="14" />
          {segments.map(({ pct, startPercent, color, lang }) => {
            const dash = (pct / 100) * circumference;
            const gap = circumference - dash;
            const offset = circumference - (startPercent / 100) * circumference;
            return (
              <circle
                key={lang}
                cx="65"
                cy="65"
                r="54"
                fill="none"
                stroke={color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: "stroke-dasharray 0.8s ease", filter: `drop-shadow(0 0 4px ${color})` }}
              />
            );
          })}
          <text x="65" y="60" textAnchor="middle" fontSize="11" fontFamily="var(--font-jetbrains-mono)" fill="#94a3b8">
            Top
          </text>
          <text x="65" y="76" textAnchor="middle" fontSize="11" fontFamily="var(--font-jetbrains-mono)" fill="#94a3b8">
            Langs
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2">
        {segments.map(({ lang, pct, color }) => (
          <div key={lang} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }}
            />
            <span className="text-xs font-mono text-slate-400">{lang}</span>
            <span className="text-xs font-mono ml-auto" style={{ color }}>{pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHubStats() {
  const { user, totalStars, totalForks, languageStats, loading } = useGitHubStats();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const statCards = [
    {
      icon: GitBranch,
      label: "Public Repos",
      value: user?.public_repos ?? 22,
      color: "#7c3aed",
    },
    {
      icon: Star,
      label: "Total Stars",
      value: totalStars || 94,
      color: "#fbbf24",
    },
    {
      icon: GitFork,
      label: "Total Forks",
      value: totalForks || 31,
      color: "#06b6d4",
    },
    {
      icon: Code2,
      label: "Followers",
      value: user?.followers ?? 48,
      color: "#f43f5e",
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="glass-card rounded-3xl p-8 relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <Code2 size={16} className="text-violet-400" />
            </div>
            <div>
              <p className="text-sm font-mono text-slate-400">
                github.com/{user?.login ?? "kenisha007"}
              </p>
            </div>
            <div
              className="ml-auto flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full"
              style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#22c55e", animation: "pulse-dot 2s infinite" }}
              />
              Live
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statCards.map(({ icon: Icon, label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-2xl p-4 flex flex-col gap-2"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <Icon size={16} style={{ color }} />
                <p className="font-display font-800 text-2xl text-white">
                  {inView && !loading ? (
                    <CountUp end={value} duration={2} delay={i * 0.08} />
                  ) : (
                    "—"
                  )}
                </p>
                <p className="text-xs font-mono text-slate-500">{label}</p>
              </motion.div>
            ))}
          </div>

          {/* Bottom: heatmap + donut */}
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-start">
            <div>
              <p className="text-xs font-mono text-slate-500 mb-3">Contribution Activity</p>
              <ContributionHeatmap />
            </div>
            <div>
              <p className="text-xs font-mono text-slate-500 mb-4">Language Distribution</p>
              {Object.keys(languageStats).length > 0 ? (
                <LanguageDonut stats={languageStats} />
              ) : (
                <LanguageDonut
                  stats={{ Python: 58, TypeScript: 18, JavaScript: 12, "C++": 7, HTML: 5 }}
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
