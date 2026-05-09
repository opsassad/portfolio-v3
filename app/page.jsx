"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Menu from "@/components/Menu";
import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import StackSection from "@/components/StackSection";
import ProjectsIntro from "@/components/ProjectsIntro";
import ProjectSection from "@/components/ProjectSection";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = typeof window !== "undefined" ? window.__lenis : null;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
    }
    return () => {
      if (lenis) lenis.off("scroll", ScrollTrigger.update);
    };
  }, []);

  return (
    <>
      <Intro />
      <Header onMenuClick={() => setMenuOpen(true)} />
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main
        style={{
          padding: "78px 18px 18px 18px",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          zIndex: 1,
          gap: "clamp(36px, 6vh, 80px)",
        }}
      >
        <Hero />
        <StackSection />
        <TechStack />
        <ProjectsIntro count={projects.length} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(20px, 3vh, 40px)",
          }}
        >
          {projects.map((p, i) => (
            <ProjectSection
              key={p.id}
              project={p}
              layout={i % 2 === 0 ? "image-right" : "image-left"}
            />
          ))}
        </div>

        <Footer />
      </main>
    </>
  );
}
