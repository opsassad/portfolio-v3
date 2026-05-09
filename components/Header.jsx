"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Header({ onMenuClick }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, delay: 0.2, ease: "power3.out" }
    );
  }, []);

  return (
    <header
      ref={ref}
      style={{
        position: "fixed",
        top: 18,
        left: 18,
        right: 18,
        zIndex: 80,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        pointerEvents: "none",
        // Pixel-blend with whatever's underneath. White inks below get
        // inverted to black on light pages, stay white on dark cards.
        mixBlendMode: "difference",
      }}
    >
      <a
        href="#"
        aria-label="home"
        style={{
          pointerEvents: "auto",
          display: "inline-flex",
          alignItems: "center",
          padding: "10px 12px",
          gap: 6,
        }}
      >
        <Mark />
      </a>

      <button
        onClick={onMenuClick}
        aria-label="open menu"
        style={{
          pointerEvents: "auto",
          padding: "10px 12px",
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 400,
            // White on the difference layer → reads as dark on light bgs,
            // light on dark bgs. Auto-inverts as content scrolls behind.
            color: "#ffffff",
            letterSpacing: "-0.01em",
          }}
        >
          Menu
        </span>
        <Burger />
      </button>
    </header>
  );
}

function Mark() {
  return (
    <img
      src="/portfolio-logo.svg"
      alt="thisisassad"
      width="34"
      height="34"
      style={{
        display: "block",
        width: 34,
        height: 34,
        userSelect: "none",
        // Pre-invert the logo's source pixels so the header's
        // mix-blend-mode: difference re-inverts them back to the right look:
        //   - on light page bg → dark square with light text (normal look)
        //   - on dark cards   → light square with dark text  (inverted look)
        filter: "invert(1)",
      }}
      draggable={false}
    />
  );
}

function Burger() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
      {/* White strokes — the difference blend on the header inverts them
          per pixel against the content scrolling behind. */}
      <path d="M2 2H20" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2 7H20" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2 12H20" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
