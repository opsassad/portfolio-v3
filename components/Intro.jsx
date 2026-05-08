"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const BLACK = "#000000";
const WHITE = "#f3f2ed";
const TEXT_LIGHT = "rgba(243,242,237,0.85)";

export default function Intro() {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;

    const lenis = typeof window !== "undefined" ? window.__lenis : null;
    if (lenis) lenis.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Initial state — invisible, blurred, slightly tracked out
    gsap.set(text, {
      opacity: 0,
      filter: "blur(10px)",
      letterSpacing: "0.08em",
      color: TEXT_LIGHT,
    });
    gsap.set(container, { backgroundColor: BLACK });

    const tl = gsap.timeline({
      onComplete: () => {
        if (lenis) lenis.start();
        document.body.style.overflow = prevOverflow;
        setVisible(false);
      },
    });

    // Phase 1 — held black silence
    tl.to({}, { duration: 0.7 });

    // Phase 2 — slow eerie materialization, blur clears, letters settle
    tl.to(text, {
      opacity: 1,
      filter: "blur(0px)",
      letterSpacing: "0.005em",
      duration: 1.6,
      ease: "power2.out",
    });

    // Phase 3 — held still, long enough to feel watched
    tl.to({}, { duration: 2.6 });

    // Phase 4 — strobe inversion exit. The whole screen flips between
    // (black bg / white text) and (white bg / black text) in five rapid
    // pulses, then degrades into blur and dissolves to black.
    tl.addLabel("flicker");

    const FLICKER_DUR = 0.9;

    // Container background — alternates between deep black and bright off-white
    tl.to(
      container,
      {
        keyframes: {
          "0%":   { backgroundColor: BLACK },
          "10%":  { backgroundColor: WHITE },
          "18%":  { backgroundColor: BLACK },
          "28%":  { backgroundColor: WHITE },
          "38%":  { backgroundColor: BLACK },
          "50%":  { backgroundColor: WHITE },
          "62%":  { backgroundColor: BLACK },
          "74%":  { backgroundColor: WHITE },
          "86%":  { backgroundColor: BLACK },
          "100%": { backgroundColor: BLACK },
        },
        duration: FLICKER_DUR,
        ease: "none",
      },
      "flicker"
    );

    // Text color + opacity — inverts in sync, then dissolves
    tl.to(
      text,
      {
        keyframes: {
          "0%":   { opacity: 1, color: TEXT_LIGHT, filter: "blur(0px)" },
          "10%":  { opacity: 1, color: BLACK,      filter: "blur(0px)" },
          "18%":  { opacity: 1, color: TEXT_LIGHT, filter: "blur(0px)" },
          "28%":  { opacity: 1, color: BLACK,      filter: "blur(0px)" },
          "38%":  { opacity: 1, color: TEXT_LIGHT, filter: "blur(0.5px)" },
          "50%":  { opacity: 1, color: BLACK,      filter: "blur(0.5px)" },
          "62%":  { opacity: 0.7, color: TEXT_LIGHT, filter: "blur(1.5px)" },
          "74%":  { opacity: 0.5, color: BLACK,      filter: "blur(2.5px)" },
          "86%":  { opacity: 0.2, color: TEXT_LIGHT, filter: "blur(5px)" },
          "100%": { opacity: 0,   color: TEXT_LIGHT, filter: "blur(8px)" },
        },
        duration: FLICKER_DUR,
        ease: "none",
      },
      "flicker"
    );

    return () => {
      tl.kill();
      if (lenis) lenis.start();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "auto",
        userSelect: "none",
        // Inline so the very first paint is already black — no flash of the
        // page beneath before useEffect / GSAP gets to set state.
        backgroundColor: BLACK,
        willChange: "background-color",
      }}
    >
      <p
        ref={textRef}
        style={{
          fontSize: "clamp(22px, 2.2vw, 34px)",
          margin: 0,
          fontWeight: 400,
          lineHeight: 1.35,
          // Same reason — invisible / blurred / spread until GSAP takes over.
          opacity: 0,
          filter: "blur(10px)",
          letterSpacing: "0.08em",
          color: TEXT_LIGHT,
          willChange: "opacity, filter, letter-spacing, color",
        }}
      >
        you weren&apos;t supposed to find this.
      </p>
    </div>
  );
}
