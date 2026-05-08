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
            color: "var(--ink)",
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
    <span
      aria-label="thisisassad"
      style={{
        display: "inline-block",
        fontSize: 14,
        fontWeight: 600,
        color: "var(--ink)",
        letterSpacing: "-0.03em",
        lineHeight: 1,
        userSelect: "none",
        fontVariantLigatures: "none",
      }}
    >
      THISISASSAD
    </span>
  );
}

function Burger() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
      <path d="M2 2H20" stroke="#0e0e0c" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2 7H20" stroke="#0e0e0c" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2 12H20" stroke="#0e0e0c" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
