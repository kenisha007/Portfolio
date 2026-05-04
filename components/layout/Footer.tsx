"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-800 text-sm text-white gradient-border"
              style={{ background: "rgba(124,58,237,0.12)" }}
            >
              KP
            </div>
            <p className="text-sm text-slate-500 font-mono">kenisha.p // 2025</p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: personalInfo.github, label: "GitHub" },
              { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-violet-400 transition-colors"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          {/* Made with */}
          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            Built with{" "}
            <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse-slow" />
            {" "}and caffeine
          </p>
        </div>
      </div>
    </footer>
  );
}
