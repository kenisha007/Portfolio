"use client";
import { useRef, useState, type FormEvent } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Copy, Check, Send, ArrowRight } from "lucide-react";
import { personalInfo } from "@/lib/data";
import MagneticButton from "@/components/shared/MagneticButton";

type FormStatus = "idle" | "sending" | "success" | "error";

const SUBJECT_OPTIONS = [
  "Research Collaboration",
  "Internship / Job Opportunity",
  "Hackathon Team",
  "Project Discussion",
  "Speaking / Podcast",
  "Just Saying Hi",
];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-violet-400 transition-colors"
      style={{ background: "rgba(255,255,255,0.04)" }}
    >
      {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
    </button>
  );
}

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="flex flex-col items-center justify-center h-full gap-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
        className="w-20 h-20 rounded-full flex items-center justify-center"
        style={{
          background: "rgba(34,197,94,0.15)",
          border: "2px solid rgba(34,197,94,0.4)",
          boxShadow: "0 0 30px rgba(34,197,94,0.3)",
        }}
      >
        <Check size={32} className="text-green-400" />
      </motion.div>
      <div className="text-center">
        <h3 className="font-display font-700 text-white text-xl mb-2">Message received.</h3>
        <p className="text-slate-400 text-sm font-mono">I'll reply shortly — usually within 24h.</p>
      </div>
    </motion.div>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [status, setStatus] = useState<FormStatus>("idle");
  const [fields, setFields] = useState({
    name: "",
    email: "",
    subject: SUBJECT_OPTIONS[0],
    message: "",
  });
  const [shake, setShake] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fields.name || !fields.email || !fields.message) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }

    setStatus("sending");

    // EmailJS integration — replace with your own IDs
    try {
      // const emailjs = await import("@emailjs/browser");
      // await emailjs.send(
      //   "YOUR_SERVICE_ID",
      //   "YOUR_TEMPLATE_ID",
      //   { ...fields, to_name: "Kenisha" },
      //   "YOUR_PUBLIC_KEY"
      // );
      // Simulating for demo:
      await new Promise((r) => setTimeout(r, 1800));
      setStatus("success");
    } catch {
      setStatus("error");
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      copyable: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "kenisha-p-5bb002314",
      href: personalInfo.linkedin,
      copyable: false,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "kenisha007",
      href: personalInfo.github,
      copyable: false,
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(124,58,237,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-label mb-3">// 06 — Contact</p>
          <h2 className="section-title text-white">
            Let's Build
            <br />
            <span className="gradient-text">Something.</span>
          </h2>
          <p className="text-slate-400 text-base mt-4 max-w-xl mx-auto">
            Research, internships, hackathon teams, and interesting problems — I'm always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-8">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Status */}
            <div
              className="glass-card rounded-2xl p-5 flex items-center gap-3"
              style={{ borderLeft: "2px solid #22c55e" }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  background: "#22c55e",
                  boxShadow: "0 0 10px #22c55e",
                  animation: "pulse-dot 2s infinite",
                }}
              />
              <div>
                <p className="text-sm font-medium text-white">Open to Collaboration</p>
                <p className="text-xs font-mono text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <MapPin size={10} /> {personalInfo.location} 🇮🇳
                </p>
              </div>
            </div>

            {/* Contact links */}
            <div className="flex flex-col gap-3">
              {contactLinks.map(({ icon: Icon, label, value, href, copyable }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-card rounded-xl p-4 flex items-center gap-4 group hover:border-white/10 transition-all duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}
                  >
                    <Icon size={16} className="text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-slate-500">{label}</p>
                    <p className="text-sm text-slate-300 truncate">{value}</p>
                  </div>
                  {copyable && <CopyButton text={value} label={label} />}
                  {!copyable && (
                    <ArrowRight
                      size={14}
                      className="text-slate-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Response time */}
            <p className="text-xs font-mono text-slate-600 px-1">
              ⚡ Typical response: within 24 hours
            </p>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <SuccessState key="success" />
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  animate={shake ? { x: [-8, 8, -8, 8, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="form-group">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder=" "
                        required
                        value={fields.name}
                        onChange={handleChange}
                        className="form-input"
                        autoComplete="name"
                      />
                      <label htmlFor="name" className="form-label">Your Name</label>
                    </div>

                    {/* Email */}
                    <div className="form-group">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder=" "
                        required
                        value={fields.email}
                        onChange={handleChange}
                        className="form-input"
                        autoComplete="email"
                      />
                      <label htmlFor="email" className="form-label">Email Address</label>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="form-group">
                    <select
                      name="subject"
                      id="subject"
                      value={fields.subject}
                      onChange={handleChange}
                      className="form-input pt-4 pb-2 appearance-none"
                      style={{ color: fields.subject ? "#f1f5f9" : "#64748b" }}
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} style={{ background: "#0d0d14" }}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="subject" className="form-label" style={{ top: "0.3rem", fontSize: "0.7rem", color: "var(--accent-violet-light)" }}>
                      Subject
                    </label>
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <textarea
                      name="message"
                      id="message"
                      placeholder=" "
                      required
                      rows={5}
                      value={fields.message}
                      onChange={handleChange}
                      className="form-input resize-none"
                      style={{ paddingTop: "1.5rem" }}
                    />
                    <label htmlFor="message" className="form-label">Your Message</label>
                  </div>

                  {/* Submit */}
                  <MagneticButton
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-4 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 group disabled:opacity-50"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                      boxShadow: "0 0 30px rgba(124,58,237,0.35)",
                    }}
                  >
                    {status === "sending" ? (
                      <>
                        <span
                          className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                          style={{ animation: "spin 0.8s linear infinite" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </MagneticButton>

                  {status === "error" && (
                    <p className="text-xs font-mono text-rose-400 text-center">
                      Something went wrong — try emailing directly.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
