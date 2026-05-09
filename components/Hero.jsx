"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import RainbowVeil from "./RainbowVeil";
import HeroArtifact from "./HeroArtifact";
import { smoothAnchor } from "@/lib/scroll";
import { useIsMobile } from "@/lib/useViewport";

const TZ = "Asia/Dhaka";
const CITY = "DHAKA";

function formatLocal(date) {
  if (!date) return { time: "", date: "" };
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  const dateStr = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "short",
    month: "short",
    day: "numeric",
  })
    .format(date)
    .toUpperCase();
  return { time, date: dateStr };
}

export default function Hero() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const veilRef = useRef(null);
  const labelRef = useRef(null);
  const tagRef = useRef(null);
  const headlineRef = useRef(null);
  const ctaRef = useRef(null);
  const subRef = useRef(null);
  const artifactRef = useRef(null);
  const isMobile = useIsMobile();

  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const id = setInterval(update, 30 * 1000);
    return () => clearInterval(id);
  }, []);

  const { time, date } = formatLocal(now);

  useEffect(() => {
    const card = cardRef.current;
    const veil = veilRef.current;
    const label = labelRef.current;
    const tag = tagRef.current;
    const lines = headlineRef.current?.querySelectorAll(".line-inner");
    const cta = ctaRef.current;
    const sub = subRef.current;
    const artifact = artifactRef.current;
    if (!card) return;

    gsap.set(card, {
      scale: 0.985,
      opacity: 0,
      y: 28,
      filter: "blur(28px)",
    });
    gsap.set(veil, { opacity: 0.95, scale: 1.06, rotate: -4 });
    gsap.set([label, tag, sub], { opacity: 0, y: 14 });
    if (lines) gsap.set(lines, { yPercent: 110 });
    gsap.set(cta, { opacity: 0, y: 14, scale: 0.96 });
    gsap.set(artifact, { opacity: 0, scale: 0.94 });

    const tl = gsap.timeline({ delay: 0.4 });
    tl.to(card, {
      scale: 1,
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.6,
      ease: "expo.out",
    })
      .to(
        veil,
        { opacity: 0, scale: 1, rotate: 0, duration: 1.6, ease: "expo.out" },
        0
      )
      .to(label, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.5)
      .to(tag, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.6)
      .to(
        lines,
        { yPercent: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" },
        0.5
      )
      .to(sub, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.85)
      .to(
        cta,
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" },
        0.95
      )
      .to(
        artifact,
        { opacity: 0.9, scale: 1, duration: 1.4, ease: "expo.out" },
        0.55
      );

    return () => tl.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: "calc(100vh - 96px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        ref={cardRef}
        style={{
          flex: 1,
          background: "var(--card)",
          borderRadius: 28,
          border: "1px solid var(--card-border)",
          overflow: "hidden",
          position: "relative",
          isolation: "isolate",
          willChange: "transform, opacity, filter",
        }}
      >
        <RainbowVeil ref={veilRef} radius={28} />

        {/* (artifact moved into the inner content flex below so it can be
            inline on mobile and absolute on desktop with the same ref) */}

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "clamp(28px, 5vw, 64px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <span
              ref={labelRef}
              suppressHydrationWarning
              style={{
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--ink)",
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {time ? `${CITY} — ${time}` : CITY}
            </span>

            <span
              ref={tagRef}
              suppressHydrationWarning
              style={{
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {date || " "}
            </span>
          </div>

          {/* Topographic contour artifact.
              Mobile: inline in the flex flow — sits between top labels and
              the headline, filling the empty middle of the card.
              Desktop: absolute-positioned in the upper-right corner. */}
          <div
            ref={artifactRef}
            aria-hidden
            style={
              isMobile
                ? {
                    position: "relative",
                    width: "100%",
                    height: "clamp(280px, 44vh, 460px)",
                    pointerEvents: "none",
                    opacity: 0,
                    flex: "0 0 auto",
                    overflow: "visible",
                  }
                : {
                    position: "absolute",
                    top: "clamp(40px, 5vh, 80px)",
                    right: "clamp(-40px, -3vw, -80px)",
                    width: "clamp(380px, 44vw, 720px)",
                    height: "clamp(260px, 32vw, 440px)",
                    pointerEvents: "none",
                    opacity: 0,
                    zIndex: 2,
                    overflow: "visible",
                  }
            }
          >
            <HeroArtifact color="#0e0e0c" />
          </div>

          <div>
            <h1
              ref={headlineRef}
              style={{
                fontSize: "clamp(48px, 9vw, 156px)",
                fontWeight: 400,
                letterSpacing: "-0.045em",
                lineHeight: 0.95,
                color: "var(--ink)",
                maxWidth: "14ch",
              }}
            >
              <span style={{ display: "block", overflow: "hidden" }}>
                <span
                  className="line-inner"
                  style={{ display: "block", willChange: "transform" }}
                >
                  Quiet software,
                </span>
              </span>
              <span style={{ display: "block", overflow: "hidden" }}>
                <span
                  className="line-inner"
                  style={{ display: "block", willChange: "transform" }}
                >
                  made carefully.
                </span>
              </span>
            </h1>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 24,
              }}
            >
              <p
                ref={subRef}
                style={{
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: "var(--ink-muted)",
                  maxWidth: "44ch",
                  fontWeight: 400,
                }}
              >
                One person. Seven projects below.
                Interfaces, products, the tools to build them.
              </p>

              <a
                ref={ctaRef}
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  smoothAnchor("#work");
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "14px 22px",
                  borderRadius: 999,
                  background: "var(--ink)",
                  color: "#fafaf6",
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                  willChange: "transform",
                }}
                onMouseEnter={(e) =>
                  gsap.to(e.currentTarget, {
                    scale: 1.04,
                    duration: 0.4,
                    ease: "power3.out",
                  })
                }
                onMouseLeave={(e) =>
                  gsap.to(e.currentTarget, {
                    scale: 1,
                    duration: 0.4,
                    ease: "power3.out",
                  })
                }
              >
                View the work
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 11L11 3M11 3H5M11 3V9"
                    stroke="#fafaf6"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
