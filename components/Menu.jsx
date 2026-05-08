"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const ITEMS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "mailto:hello@thisisassad.com" },
];

export default function Menu({ open, onClose }) {
  const overlayRef = useRef(null);
  const sheetRef = useRef(null);
  const itemsRef = useRef([]);
  const closeRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const sheet = sheetRef.current;
    const close = closeRef.current;
    const items = itemsRef.current.filter(Boolean);
    if (!overlay || !sheet) return;

    if (open) {
      gsap.set(overlay, { display: "block", opacity: 0 });
      gsap.set(sheet, { yPercent: -100 });
      gsap.set(close, { opacity: 0, scale: 0.85 });
      gsap.set(items, { y: 24, opacity: 0 });

      const tl = gsap.timeline();
      tl.to(overlay, { opacity: 1, duration: 0.25, ease: "power2.out" })
        .to(sheet, { yPercent: 0, duration: 1.1, ease: "expo.out" }, 0)
        .to(close, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, 0.4)
        .to(
          items,
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "expo.out",
          },
          0.35
        );

      const lenis = typeof window !== "undefined" ? window.__lenis : null;
      if (lenis) lenis.stop();
    } else {
      const tl = gsap.timeline();
      tl.to(items, {
        y: -16,
        opacity: 0,
        duration: 0.35,
        stagger: 0.04,
        ease: "power2.in",
      })
        .to(close, { opacity: 0, scale: 0.85, duration: 0.2 }, 0)
        .to(sheet, { yPercent: -100, duration: 0.7, ease: "expo.in" }, 0.05)
        .to(overlay, { opacity: 0, duration: 0.25 }, 0.5)
        .set(overlay, { display: "none" });

      const lenis = typeof window !== "undefined" ? window.__lenis : null;
      if (lenis) lenis.start();
    }
  }, [open]);

  return (
    <div
      ref={overlayRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "none",
        pointerEvents: open ? "auto" : "none",
      }}
      onClick={onClose}
    >
      <div
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "absolute",
          inset: 18,
          background: "var(--card)",
          borderRadius: 28,
          border: "1px solid var(--card-border)",
          overflow: "hidden",
          willChange: "transform",
        }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="close menu"
          style={{
            position: "absolute",
            top: 28,
            left: 32,
            padding: 8,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M4 4L18 18" stroke="#0e0e0c" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M18 4L4 18" stroke="#0e0e0c" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <nav
          style={{
            position: "absolute",
            right: "8vw",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "2vh",
          }}
        >
          {ITEMS.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              ref={(el) => (itemsRef.current[i] = el)}
              onClick={onClose}
              style={{
                fontSize: "clamp(48px, 8vw, 120px)",
                fontWeight: 400,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                color: "var(--ink)",
                display: "inline-block",
                willChange: "transform",
              }}
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget, { x: -10, duration: 0.4, ease: "power3.out" });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, { x: 0, duration: 0.4, ease: "power3.out" });
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div
          style={{
            position: "absolute",
            left: 32,
            bottom: 28,
            fontSize: 12,
            color: "var(--ink-muted)",
            letterSpacing: "0.02em",
          }}
        >
          © 2025 — built quietly.
        </div>
      </div>
    </div>
  );
}
