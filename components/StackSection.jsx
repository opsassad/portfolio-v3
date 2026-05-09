"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StackCardCanvas from "./StackCardCanvas";
import { useIsMobile } from "@/lib/useViewport";

const CARDS = [
  {
    kind: "geodesic",
    n: "01",
    title: "Design",
    body:
      "Interfaces I'd actually want to use. The kind where the type, the spacing, the rest of it gets out of your way.",
    bg: "#ffffff",
    fg: "#0e0e0c",
    muted: "rgba(14,14,12,0.55)",
    border: "var(--card-border)",
    particle: "#0e0e0c",
  },
  {
    kind: "ink",
    n: "02",
    title: "Engineering",
    body:
      "TypeScript and React on the front, whatever fits behind it. Code I'd be happy to read again next year.",
    bg: "#f5f1e8",
    fg: "#0e0e0c",
    muted: "rgba(14,14,12,0.58)",
    border: "rgba(14,14,12,0.08)",
    particle: "#0e0e0c",
  },
  {
    kind: "lissajous",
    n: "03",
    title: "Product",
    body:
      "I take projects from the whiteboard to the live URL. Concept, scope, design, build. One person, every part.",
    bg: "#0e0e0c",
    fg: "#f3f2ed",
    muted: "rgba(243,242,237,0.58)",
    border: "rgba(243,242,237,0.08)",
    particle: "#f3f2ed",
  },
];

export default function StackSection() {
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const isMobile = useIsMobile();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const head = headRef.current;
    const titleLines = titleRef.current?.querySelectorAll(".line-inner");
    const cards = cardsRef.current.filter(Boolean);
    if (!section) return;

    if (titleLines) gsap.set(titleLines, { yPercent: 110 });
    gsap.set(cards, { opacity: 0, y: 56, filter: "blur(20px)" });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(
          titleLines,
          { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" },
          0
        ).to(
          cards,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.5,
            stagger: 0.13,
            ease: "expo.out",
          },
          0.3
        );
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{
        minHeight: "calc(100vh - 96px)",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(20px, 2.6vw, 40px)",
      }}
    >
      {/* Section headline (left aligned, big) */}
      <h2
        ref={titleRef}
        style={{
          fontSize: "clamp(40px, 6vw, 96px)",
          fontWeight: 400,
          letterSpacing: "-0.045em",
          lineHeight: 0.95,
          color: "var(--ink)",
          maxWidth: "20ch",
          padding: "0 4px",
        }}
      >
        <span style={{ display: "block", overflow: "hidden" }}>
          <span className="line-inner" style={{ display: "block", willChange: "transform" }}>
            How the work
          </span>
        </span>
        <span style={{ display: "block", overflow: "hidden" }}>
          <span className="line-inner" style={{ display: "block", willChange: "transform" }}>
            actually gets made.
          </span>
        </span>
      </h2>

      {/* Three cards — stack vertically on mobile so each card stays legible */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: isMobile ? 14 : 18,
          minHeight: 0,
        }}
      >
        {CARDS.map((c, i) => (
          <article
            key={c.kind}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{
              background: c.bg,
              color: c.fg,
              border: `1px solid ${c.border}`,
              borderRadius: 28,
              overflow: "hidden",
              padding: "clamp(22px, 2.4vw, 36px)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              willChange: "transform, opacity, filter",
              minHeight: isMobile ? 380 : 480,
            }}
          >
            {/* WebGL canvas */}
            <div
              style={{
                flex: 1,
                position: "relative",
                minHeight: 0,
                margin: "8px -8px",
              }}
            >
              <StackCardCanvas kind={c.kind} color={c.particle} />
            </div>

            {/* Title */}
            <h3
              style={{
                fontSize: "clamp(28px, 2.6vw, 42px)",
                fontWeight: 400,
                letterSpacing: "-0.035em",
                lineHeight: 1,
              }}
            >
              {c.title}.
            </h3>

            {/* Body */}
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.55,
                color: c.muted,
              }}
            >
              {c.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
