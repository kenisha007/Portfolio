"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/shared/LoadingScreen";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import { motion, AnimatePresence } from "framer-motion";

// Lazy load GitHub stats (heavy API call)
const GitHubStats = dynamic(() => import("@/components/sections/GitHubStats"), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Prevent scroll during loading
  useEffect(() => {
    if (!loaded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Navbar />

            <main className="relative">
              {/* Ambient background elements */}
              <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                {/* Top-left violet orb */}
                <div
                  className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
                    filter: "blur(40px)",
                    animation: "float 12s ease-in-out infinite",
                  }}
                />
                {/* Bottom-right cyan orb */}
                <div
                  className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
                    filter: "blur(40px)",
                    animation: "float 16s ease-in-out infinite 4s",
                  }}
                />
              </div>

              <div className="relative z-10">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Achievements />
                <GitHubStats />
                <Contact />
              </div>
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
