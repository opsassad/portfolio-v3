"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RainbowVeil from "./RainbowVeil";
import { useIsMobile } from "@/lib/useViewport";

export default function ProjectSection({ project, layout = "image-right" }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const veilRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const indexRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);
  const metaRef = useRef(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const card = cardRef.current;
    const veil = veilRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;
    const idx = indexRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;
    const meta = metaRef.current;
    if (!section) return;

    gsap.set(card, {
      opacity: 0,
      scale: 0.985,
      y: 40,
      filter: "blur(28px)",
    });
    gsap.set(veil, {
      opacity: 0.95,
      scale: 1.06,
      rotate: layout === "image-right" ? -4 : 4,
    });
    gsap.set([idx, title, tagline, meta], { y: 22, opacity: 0 });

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
            [idx, title, tagline, meta],
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "expo.out",
            },
            0.5
          );
      },
    });

    return () => trigger.kill();
  }, [layout]);

  const imageOnRight = layout === "image-right";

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
          display: "grid",
          // Mobile: image on top, sidebar below — single column.
          // Desktop: alternate side-by-side layouts.
          gridTemplateColumns: isMobile
            ? "1fr"
            : imageOnRight
              ? "minmax(280px, 1fr) 2.4fr"
              : "2.4fr minmax(280px, 1fr)",
          gridTemplateRows: isMobile ? "minmax(220px, 1fr) auto" : "auto",
          position: "relative",
          isolation: "isolate",
          willChange: "transform, opacity, filter",
        }}
      >
        <RainbowVeil ref={veilRef} radius={28} />
        {isMobile ? (
          // Mobile: image always on top, sidebar always below
          <>
            <ImagePanel
              project={project}
              imageWrapRef={imageWrapRef}
              imageRef={imageRef}
              isMobile
            />
            <Sidebar
              project={project}
              indexRef={indexRef}
              titleRef={titleRef}
              taglineRef={taglineRef}
              metaRef={metaRef}
              position="bottom"
              isMobile
            />
          </>
        ) : imageOnRight ? (
          <>
            <Sidebar
              project={project}
              indexRef={indexRef}
              titleRef={titleRef}
              taglineRef={taglineRef}
              metaRef={metaRef}
              position="left"
            />
            <ImagePanel
              project={project}
              imageWrapRef={imageWrapRef}
              imageRef={imageRef}
            />
          </>
        ) : (
          <>
            <ImagePanel
              project={project}
              imageWrapRef={imageWrapRef}
              imageRef={imageRef}
            />
            <Sidebar
              project={project}
              indexRef={indexRef}
              titleRef={titleRef}
              taglineRef={taglineRef}
              metaRef={metaRef}
              position="right"
            />
          </>
        )}
      </div>
    </section>
  );
}

function Sidebar({ project, indexRef, titleRef, taglineRef, metaRef, position, isMobile }) {
  return (
    <aside
      style={{
        background: "#f7f6f1",
        // Border lives on the side that touches the image. On mobile, image
        // sits on top so the border is on top.
        borderRight: position === "left" ? "1px solid var(--card-border)" : "none",
        borderLeft: position === "right" ? "1px solid var(--card-border)" : "none",
        borderTop: position === "bottom" ? "1px solid var(--card-border)" : "none",
        padding: isMobile ? "clamp(20px, 5vw, 32px)" : "clamp(24px, 3vw, 40px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: isMobile ? 18 : 0,
        minHeight: 0,
      }}
    >
      <div>
        <div
          ref={indexRef}
          style={{
            fontSize: 12,
            color: "var(--ink-muted)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: 12,
            willChange: "transform",
          }}
        >
          Work / {project.index}
        </div>
        <h2
          ref={titleRef}
          style={{
            fontSize: "clamp(32px, 3.2vw, 52px)",
            fontWeight: 400,
            letterSpacing: "-0.035em",
            lineHeight: 1,
            color: "var(--ink)",
            marginBottom: 14,
            willChange: "transform",
          }}
        >
          {project.title}
        </h2>
        <p
          ref={taglineRef}
          style={{
            fontSize: 15,
            lineHeight: 1.45,
            color: "var(--ink-muted)",
            maxWidth: "32ch",
            willChange: "transform",
          }}
        >
          {project.description}
        </p>
      </div>

      <div
        ref={metaRef}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          fontSize: 12,
          color: "var(--ink-muted)",
          letterSpacing: "0.01em",
          willChange: "transform",
        }}
      >
        <Row k="Role" v={project.role} />
        <Row k="Year" v={project.year} />
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            marginTop: 10,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            color: "var(--ink)",
            fontSize: 13,
            fontWeight: 500,
          }}
          onMouseEnter={(e) =>
            gsap.to(e.currentTarget.querySelector("svg"), {
              x: 4,
              duration: 0.35,
              ease: "power3.out",
            })
          }
          onMouseLeave={(e) =>
            gsap.to(e.currentTarget.querySelector("svg"), {
              x: 0,
              duration: 0.35,
              ease: "power3.out",
            })
          }
        >
          Visit project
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
      </div>
    </aside>
  );
}

function Row({ k, v }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
      <span style={{ color: "var(--ink-muted)" }}>{k}</span>
      <span style={{ color: "var(--ink)" }}>{v}</span>
    </div>
  );
}

function ImagePanel({ project, imageWrapRef, imageRef, isMobile }) {
  return (
    <div
      style={{
        padding: isMobile ? "16px" : "clamp(20px, 2.4vw, 32px)",
        display: "flex",
        alignItems: "stretch",
        minHeight: isMobile ? 220 : 0,
      }}
    >
      <div
        ref={imageWrapRef}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 18,
          overflow: "hidden",
          background: "#eeece4",
          willChange: "clip-path",
        }}
      >
        <img
          ref={imageRef}
          src={project.image}
          alt={project.title}
          loading="lazy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            willChange: "transform",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 16,
            bottom: 16,
            display: "inline-flex",
            alignItems: "center",
            padding: "6px 12px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(8px)",
            fontSize: 11,
            color: "var(--ink)",
            letterSpacing: "0.02em",
          }}
        >
          {project.tagline}
        </div>
      </div>
    </div>
  );
}
