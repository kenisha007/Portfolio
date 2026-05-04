"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);

  const ringX = useSpring(dotX, { stiffness: 150, damping: 20 });
  const ringY = useSpring(dotY, { stiffness: 150, damping: 20 });

  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseDown = () => setClicking(true);
    const handleMouseUp = () => setClicking(false);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.closest("a, button, [role='button'], input, textarea, select, label, [data-cursor]");
      if (isInteractive) {
        setHovering(true);
        const text = (isInteractive as HTMLElement).getAttribute("data-cursor");
        setCursorText(text || "");
      } else {
        setHovering(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleHoverStart);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleHoverStart);
    };
  }, [dotX, dotY, visible]);

  if (typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches) {
    return null;
  }

  return (
    <>
      {/* Dot */}
      <motion.div
        className="custom-cursor-dot"
        style={{
          x: dotX,
          y: dotY,
          opacity: visible ? 1 : 0,
          scale: clicking ? 0.5 : hovering ? 0 : 1,
        }}
        transition={{ scale: { duration: 0.15 } }}
      />

      {/* Ring */}
      <motion.div
        className={`custom-cursor-ring ${hovering ? "hover" : ""} ${clicking ? "clicking" : ""}`}
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
      >
        {cursorText && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.6rem",
              fontFamily: "var(--font-mono)",
              color: "var(--accent-violet-light)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
}
