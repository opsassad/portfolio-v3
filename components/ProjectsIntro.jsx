"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ProjectsIntro({ count = 7 }) {
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const metaRef = useRef(null);
  const titleRef = useRef(null);
  const noteRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const label = labelRef.current;
    const meta = metaRef.current;
    const lines = titleRef.current?.querySelectorAll(".line-inner");
    const note = noteRef.current;
    if (!section) return;

    if (lines) gsap.set(lines, { yPercent: 110 });
    gsap.set(note, { opacity: 0, y: 12 });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(
          lines,
          { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" },
          0
        ).to(note, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.45);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        minHeight: "55vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "clamp(48px, 6vh, 96px) 6px",
        gap: "clamp(20px, 3vh, 40px)",
        scrollMarginTop: "78px",
      }}
    >
      <h2
        ref={titleRef}
        style={{
          fontSize: "clamp(48px, 8vw, 156px)",
          fontWeight: 400,
          letterSpacing: "-0.045em",
          lineHeight: 0.92,
          color: "var(--ink)",
          maxWidth: "18ch",
        }}
      >
        <span style={{ display: "block", overflow: "hidden" }}>
          <span className="line-inner" style={{ display: "block", willChange: "transform" }}>
            Seven things
          </span>
        </span>
        <span style={{ display: "block", overflow: "hidden" }}>
          <span className="line-inner" style={{ display: "block", willChange: "transform" }}>
            I made.
          </span>
        </span>
      </h2>

      <p
        ref={noteRef}
        style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: "var(--ink-muted)",
          maxWidth: "52ch",
        }}
      >
        Newest first. Each one is live. Click to visit.
      </p>
    </section>
  );
}
