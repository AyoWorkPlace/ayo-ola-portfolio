"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";

export function SwissAtmosphere() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 500, damping: 38, mass: 0.25 });
  const smoothY = useSpring(cursorY, { stiffness: 500, damping: 38, mass: 0.25 });

  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setIsPointerFine(fine);
    if (!fine) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, [data-interactive='true']")
      );
      setIsHoveringInteractive(interactive);
    };

    const onLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Subtle tactile paper / obsidian film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Razor-thin 2px vermilion editorial scroll progress rule */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%", backgroundColor: "var(--accent)" }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] pointer-events-none"
        aria-hidden="true"
      />

      {/* Precision Swiss drafting cursor ring (desktop fine pointer only) */}
      {isPointerFine && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            width: isHoveringInteractive ? 34 : 14,
            height: isHoveringInteractive ? 34 : 14,
            borderColor: isHoveringInteractive
              ? "var(--accent)"
              : "var(--hairline-strong)",
            backgroundColor: isHoveringInteractive
              ? "var(--accent-soft)"
              : "transparent",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          className="fixed top-0 left-0 z-[65] rounded-full border pointer-events-none hidden md:block"
          aria-hidden="true"
        />
      )}
    </>
  );
}
