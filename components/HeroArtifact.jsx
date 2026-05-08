"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* Thread unraveling — a single continuous line that writes itself in real
   time. The "pen" follows a curl-noise vector field, so the path curves,
   doubles back, and never repeats. The line has a fixed-length tail that
   fades to invisible at the back, so the visible portion looks like a
   trailing thread being drawn by an unseen hand. A small filled dot rides
   on the leading edge — the drawing instrument.

   No bounding shape, no symmetry, no patterns of "many lines". Just one
   thinking line. */

const VERTEX = /* glsl */ `
  attribute float aU;
  varying float vU;
  void main() {
    vU = aU;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// vU is 0 at the OLDEST point (tail) and 1 at the NEWEST point (head).
const FRAGMENT = /* glsl */ `
  precision mediump float;
  varying float vU;
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    // Tail fades from invisible up to ~0.7 of the line, then the head holds.
    float a = smoothstep(0.0, 0.7, vU);
    a = pow(a, 1.3);
    gl_FragColor = vec4(uColor, a * uOpacity);
  }
`;

function curl2D(x, y, t) {
  // Cheap 2D curl noise. Two octaves of sin/cos, turned into a divergence-free
  // vector field via finite-difference of a scalar field.
  const e = 0.0015;
  const scalar = (px, py) =>
    Math.sin(px * 1.4 + t * 0.45) * Math.cos(py * 1.2 + t * 0.32) +
    Math.sin((px + py) * 0.7 - t * 0.21) * 0.55 +
    Math.sin(px * 2.6 - py * 2.1 + t * 0.18) * 0.32;
  const dndy = (scalar(x, y + e) - scalar(x, y - e)) / (2 * e);
  const dndx = (scalar(x + e, y) - scalar(x - e, y)) / (2 * e);
  // Curl in 2D: ( ∂n/∂y, -∂n/∂x )
  return [dndy, -dndx];
}

function ThreadUnraveling({ color }) {
  const lineRef = useRef();
  const headDotRef = useRef();
  const headHaloRef = useRef();
  const N = 480;

  const positions = useMemo(() => new Float32Array(N * 3), [N]);
  const us = useMemo(() => {
    const arr = new Float32Array(N);
    for (let i = 0; i < N; i++) arr[i] = i / (N - 1);
    return arr;
  }, [N]);

  const head = useRef({ x: 0.0, y: 0.0 });
  const initialized = useRef(false);

  const SPEED = 0.55;
  const FIXED_DT = 1 / 60; // simulation step used both for prefill & runtime
  const MAX_STEP_LEN = 0.025; // cap per-step travel distance (in scene units)

  // Step the simulation forward by FIXED_DT given a time t. Mutates head, returns new pos.
  const step = (t) => {
    const [vx, vy] = curl2D(head.current.x * 0.9, head.current.y * 0.9, t);
    let fx = vx;
    let fy = vy;
    const r2 =
      head.current.x * head.current.x + head.current.y * head.current.y;
    if (r2 > 0.9 * 0.9) {
      const overshoot = Math.sqrt(r2) - 0.9;
      fx -= head.current.x * overshoot * 4.0;
      fy -= head.current.y * overshoot * 4.0;
    }
    let dx = fx * SPEED * FIXED_DT;
    let dy = fy * SPEED * FIXED_DT;
    // Hard cap on per-step distance — prevents any single frame producing a long
    // visible chord between two adjacent vertices.
    const stepLen = Math.sqrt(dx * dx + dy * dy);
    if (stepLen > MAX_STEP_LEN) {
      const k = MAX_STEP_LEN / stepLen;
      dx *= k;
      dy *= k;
    }
    head.current.x += dx;
    head.current.y += dy;
  };

  useFrame((state, delta) => {
    if (!lineRef.current) return;
    const t = state.clock.elapsedTime;

    if (!initialized.current) {
      // Pre-populate the buffer with a simulated past so the line is drawn
      // in full from the very first rendered frame — no "filling up" diagonal.
      for (let i = 0; i < N; i++) {
        const past = (i - N) * FIXED_DT;
        step(past);
        positions[i * 3] = head.current.x;
        positions[i * 3 + 1] = head.current.y;
        positions[i * 3 + 2] = 0;
      }
      initialized.current = true;
    }

    // Drive the simulation in fixed steps. Clamp to 1–3 steps per frame so a
    // paused tab returning doesn't trigger a flood of steps and so a slow
    // frame produces at most a small batch of small advances.
    const steps = Math.max(1, Math.min(3, Math.round(delta / FIXED_DT)));
    for (let s = 0; s < steps; s++) {
      step(t + s * FIXED_DT);
      positions.copyWithin(0, 3, N * 3);
      positions[(N - 1) * 3] = head.current.x;
      positions[(N - 1) * 3 + 1] = head.current.y;
      positions[(N - 1) * 3 + 2] = 0;
    }

    lineRef.current.geometry.attributes.position.needsUpdate = true;

    if (headDotRef.current) {
      headDotRef.current.position.set(head.current.x, head.current.y, 0);
    }
    if (headHaloRef.current) {
      headHaloRef.current.position.set(head.current.x, head.current.y, 0);
      const pulse = 1 + Math.sin(t * 1.6) * 0.15;
      headHaloRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group>
      <line ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={N}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aU"
            array={us}
            count={N}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={VERTEX}
          fragmentShader={FRAGMENT}
          uniforms={{
            uColor: { value: new THREE.Color(color) },
            uOpacity: { value: 0.85 },
          }}
          transparent
          depthWrite={false}
        />
      </line>

      {/* Head halo — soft glow around the drawing point */}
      <mesh ref={headHaloRef}>
        <circleGeometry args={[0.045, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} />
      </mesh>

      {/* Head dot — the tip of the pen */}
      <mesh ref={headDotRef}>
        <circleGeometry args={[0.018, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

export default function HeroArtifact({ color = "#0e0e0c" }) {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 2], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ThreadUnraveling color={color} />
    </Canvas>
  );
}
