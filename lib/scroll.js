// Smooth scroll to a hash anchor using Lenis if available, falling back to
// the browser's native smooth scroll otherwise. The header is fixed at ~78px
// so we offset by that.
export function smoothAnchor(href) {
  if (!href || typeof href !== "string" || !href.startsWith("#")) return;
  const id = href.slice(1);
  if (!id) return;
  if (typeof document === "undefined") return;

  const el = document.getElementById(id);
  if (!el) return;

  const lenis = typeof window !== "undefined" ? window.__lenis : null;
  if (lenis) {
    lenis.scrollTo(el, { offset: -78, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
