"use client";

import { useEffect, useState } from "react";

/* Tracks whether the viewport is below a breakpoint. SSR-safe: starts at
   `false` on the server, updates after first client mount. Components that
   want to flash a different layout on mobile read this and swap inline
   styles. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

export const useIsMobile = (bp = 768) =>
  useMediaQuery(`(max-width: ${bp}px)`);

export const useIsTablet = () =>
  useMediaQuery(`(min-width: 769px) and (max-width: 1024px)`);
