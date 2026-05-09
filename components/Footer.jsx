"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RainbowVeil from "./RainbowVeil";

const EMAIL = "hello@thisisassad.com";
const LINKEDIN = "https://www.linkedin.com/in/thisisassad";
const GITHUB = "https://github.com/opsassad";
const DISCORD = "https://discord.gg/r52Ync7x";

export default function Footer() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const veilRef = useRef(null);
  const headRef = useRef(null);
  const emailRef = useRef(null);
  const socialsRef = useRef(null);
  const subRef = useRef(null);
  const metaRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const card = cardRef.current;
    const veil = veilRef.current;
    const head = headRef.current?.querySelectorAll(".line-inner");
    const email = emailRef.current;
    const sub = subRef.current;
    const meta = metaRef.current;
    if (!section) return;

    gsap.set(card, {
      opacity: 0,
      scale: 0.985,
      y: 40,
      filter: "blur(28px)",
    });
    gsap.set(veil, { opacity: 0.95, scale: 1.06, rotate: -4 });
    if (head) gsap.set(head, { yPercent: 110 });
    const socials = socialsRef.current?.querySelectorAll("a");
    gsap.set([email, sub, meta], { y: 16, opacity: 0 });
    if (socials) gsap.set(socials, { y: 12, opacity: 0 });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(card, {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.6,
          ease: "expo.out",
        })
          .to(
            veil,
            {
              opacity: 0,
              scale: 1,
              rotate: 0,
              duration: 1.6,
              ease: "expo.out",
            },
            0
          )
          .to(
            head,
            { yPercent: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" },
            0.25
          )
          .to(
            [email, sub, meta],
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "expo.out",
            },
            0.55
          )
          .to(
            socials,
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "expo.out",
            },
            0.75
          );
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        minHeight: "calc(100vh - 96px)",
        display: "flex",
        flexDirection: "column",
        marginTop: "clamp(56px, 8vh, 140px)",
        scrollMarginTop: "78px",
      }}
    >
      <div
        ref={cardRef}
        style={{
          flex: 1,
          background: "var(--ink)",
          color: "#f3f2ed",
          borderRadius: 28,
          overflow: "hidden",
          padding: "clamp(28px, 5vw, 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          isolation: "isolate",
          willChange: "transform, opacity, filter",
        }}
      >
        <RainbowVeil ref={veilRef} radius={28} />
        <span
          style={{
            fontSize: 12,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "rgba(243,242,237,0.55)",
            alignSelf: "flex-end",
          }}
        >
          2026
        </span>

        <div>
          <h2
            ref={headRef}
            style={{
              fontSize: "clamp(48px, 9vw, 156px)",
              fontWeight: 400,
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
            }}
          >
            <span style={{ display: "block", overflow: "hidden" }}>
              <span
                className="line-inner"
                style={{ display: "block", willChange: "transform" }}
              >
                Let's make
              </span>
            </span>
            <span style={{ display: "block", overflow: "hidden" }}>
              <span
                className="line-inner"
                style={{ display: "block", willChange: "transform" }}
              >
                something quiet.
              </span>
            </span>
          </h2>

          <div
            style={{
              marginTop: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a
                ref={emailRef}
                href={`mailto:${EMAIL}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "14px 22px",
                  borderRadius: 999,
                  background: "#f3f2ed",
                  color: "var(--ink)",
                  fontSize: 14,
                  fontWeight: 500,
                  alignSelf: "flex-start",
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
                {EMAIL}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 11L11 3M11 3H5M11 3V9"
                    stroke="#0e0e0c"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <div
                ref={socialsRef}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  paddingLeft: 4,
                  fontSize: 12,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(243,242,237,0.55)",
                  fontWeight: 500,
                  flexWrap: "wrap",
                }}
              >
                <SocialLink label="LinkedIn" handle="thisisassad" href={LINKEDIN} />
                <span style={{ opacity: 0.4 }}>·</span>
                <SocialLink label="GitHub" handle="opsassad" href={GITHUB} />
                <span style={{ opacity: 0.4 }}>·</span>
                <SocialLink label="Discord" handle="invite" href={DISCORD} />
              </div>
            </div>

            <p
              ref={subRef}
              style={{
                fontSize: 15,
                lineHeight: 1.5,
                color: "rgba(243,242,237,0.6)",
                maxWidth: "40ch",
              }}
            >
              Reading every cold email. Try me.
            </p>
          </div>
        </div>

        <div
          ref={metaRef}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 12,
            color: "rgba(243,242,237,0.55)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          <span>One pair of hands</span>
          <span>© 2026</span>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ label, handle, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        color: "rgba(243,242,237,0.7)",
        transition: "color 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#f3f2ed")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(243,242,237,0.7)")}
    >
      {label}
      <span style={{ opacity: 0.55, marginLeft: 2, textTransform: "none", letterSpacing: 0 }}>
        / {handle}
      </span>
      <svg width="11" height="11" viewBox="0 0 14 14" fill="none" style={{ marginLeft: 2 }}>
        <path
          d="M3 11L11 3M11 3H5M11 3V9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
