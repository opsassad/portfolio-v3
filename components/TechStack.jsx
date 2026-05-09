"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile } from "@/lib/useViewport";

/* ------------------------------------------------------------------ */
/* Inline SVG marks for brands the Simple Icons CDN no longer hosts. */
const OpenAIIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973v5.677a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.661zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
  </svg>
);

const AnthropicIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M13.827 3.52h3.603L24 20.481h-3.603l-6.57-16.961zm-7.258 0h3.851l6.57 16.961H13.532l-1.343-3.461H5.319l-1.343 3.461H.371l6.198-16.961zm.71 4.064L5.018 13.43h4.524L7.279 7.583z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Three categories, mirroring the StackSection's 3-card rhythm:
   white → cream → dark.                                              */
const CARDS = [
  {
    key: "frontend",
    title: "Frontend",
    body:
      "The hand-feel. Type, motion, components — everything the visitor actually touches.",
    techs: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
    ],
    // Sage / moss — light, warm-leaning earth tone
    bg: "#dde3d3",
    fg: "#0e0e0c",
    muted: "rgba(14,14,12,0.55)",
    border: "rgba(14,14,12,0.08)",
    iconColor: "0e0e0c",
  },
  {
    key: "backend",
    title: "Backend & Data",
    body:
      "Everything behind the URL. Auth, queries, the parts that have to stay correct under load.",
    techs: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Python", slug: "python" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Neon", slug: "neon" },
      { name: "Supabase", slug: "supabase" },
    ],
    // Wheat / sand — middle of the earth-tone family
    bg: "#e6d8c1",
    fg: "#0e0e0c",
    muted: "rgba(14,14,12,0.58)",
    border: "rgba(14,14,12,0.08)",
    iconColor: "0e0e0c",
  },
  {
    key: "apis",
    title: "APIs & Cloud",
    body:
      "The hosted bits. Deploys, payments, intelligence on tap. Plug it in, get out of the way.",
    techs: [
      { name: "OpenAI API", Icon: OpenAIIcon },
      { name: "Claude API", Icon: AnthropicIcon },
      { name: "Stripe", slug: "stripe" },
      { name: "Vercel", slug: "vercel" },
    ],
    // Warm umber — softer than pure ink, stays in the earth-tone family
    // while anchoring the trio with weight. Mirrors the dark Product card
    // at the same column position in the StackSection above.
    bg: "#26201a",
    fg: "#f3f2ed",
    muted: "rgba(243,242,237,0.62)",
    border: "rgba(243,242,237,0.08)",
    iconColor: "f3f2ed",
  },
];

const ICON_SIZE = 22;

function TechRow({ tech, card }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          width: ICON_SIZE,
          height: ICON_SIZE,
          flexShrink: 0,
          color: card.fg,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {tech.Icon ? (
          <tech.Icon width={ICON_SIZE} height={ICON_SIZE} />
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${tech.slug}/${card.iconColor}`}
            alt=""
            aria-hidden
            loading="lazy"
            style={{ width: ICON_SIZE, height: ICON_SIZE, display: "block" }}
          />
        )}
      </div>
      <span
        style={{
          fontSize: 15,
          fontWeight: 500,
          color: card.fg,
          letterSpacing: "-0.005em",
        }}
      >
        {tech.name}
      </span>
    </div>
  );
}

export default function TechStack() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const isMobile = useIsMobile();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    const titleLines = titleRef.current?.querySelectorAll(".line-inner");
    if (!section) return;

    if (titleLines) gsap.set(titleLines, { yPercent: 110 });
    gsap.set(cards, { opacity: 0, y: 56, filter: "blur(20px)" });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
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
      style={{
        minHeight: "calc(100vh - 96px)",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(20px, 2.6vw, 40px)",
      }}
    >
      {/* Section headline — same editorial split-line treatment as the
          adjacent sections so the rhythm carries through. */}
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
            Built with
          </span>
        </span>
        <span style={{ display: "block", overflow: "hidden" }}>
          <span className="line-inner" style={{ display: "block", willChange: "transform" }}>
            these tools.
          </span>
        </span>
      </h2>

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: isMobile ? 14 : 18,
          minHeight: 0,
        }}
      >
        {CARDS.map((card, i) => (
        <article
          key={card.key}
          ref={(el) => (cardsRef.current[i] = el)}
          style={{
            background: card.bg,
            color: card.fg,
            border: `1px solid ${card.border}`,
            borderRadius: 28,
            overflow: "hidden",
            padding: "clamp(22px, 2.4vw, 36px)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            willChange: "transform, opacity, filter",
            minHeight: isMobile ? 360 : 480,
          }}
        >
          {/* Tech list — visual centerpiece (occupies the same vertical
              slot as the WebGL canvas does in StackSection). */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 16,
              padding: "8px 0",
            }}
          >
            {card.techs.map((t) => (
              <TechRow key={t.name} tech={t} card={card} />
            ))}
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
            {card.title}.
          </h3>

          {/* Body */}
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.55,
              color: card.muted,
            }}
          >
            {card.body}
          </p>
        </article>
      ))}
      </div>
    </section>
  );
}
