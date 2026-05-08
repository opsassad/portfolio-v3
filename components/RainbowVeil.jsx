"use client";

import { forwardRef } from "react";

const RainbowVeil = forwardRef(function RainbowVeil({ radius = 28 }, ref) {
  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: "absolute",
        inset: -40,
        pointerEvents: "none",
        borderRadius: radius + 40,
        zIndex: 10,
        opacity: 0,
        mixBlendMode: "overlay",
        willChange: "opacity, transform",
        background: `
          conic-gradient(
            from 200deg at 30% 110%,
            #ff4faa 0deg,
            #c160ff 60deg,
            #4d8dff 120deg,
            #4ee2f0 180deg,
            #56f8a0 230deg,
            #ffd569 290deg,
            #ff4faa 360deg
          )
        `,
        filter: "blur(70px) saturate(1.45)",
      }}
    />
  );
});

export default RainbowVeil;
