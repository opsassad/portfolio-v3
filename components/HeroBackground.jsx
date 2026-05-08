"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uReveal;

  vec3 hash3(vec3 p) {
    p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
             dot(p, vec3(269.5, 183.3, 246.1)),
             dot(p, vec3(113.5, 271.9, 124.6)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float snoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(dot(hash3(i + vec3(0,0,0)), f - vec3(0,0,0)),
              dot(hash3(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
          mix(dot(hash3(i + vec3(0,1,0)), f - vec3(0,1,0)),
              dot(hash3(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
      mix(mix(dot(hash3(i + vec3(0,0,1)), f - vec3(0,0,1)),
              dot(hash3(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
          mix(dot(hash3(i + vec3(0,1,1)), f - vec3(0,1,1)),
              dot(hash3(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y),
      u.z
    );
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;
    p.x *= 1.6;

    float t = uTime * 0.06;
    vec2 m = uMouse * 0.15;

    float n1 = snoise(vec3(p * 1.4 + m, t)) * 0.5 + 0.5;
    float n2 = snoise(vec3(p * 2.6 - m * 0.6, t * 1.3 + 5.0)) * 0.5 + 0.5;
    float n3 = snoise(vec3(p * 4.2, t * 0.7 + 9.0)) * 0.5 + 0.5;

    vec3 base = vec3(0.984, 0.980, 0.965);
    vec3 lavender = vec3(0.84, 0.80, 0.98);
    vec3 peach = vec3(0.99, 0.92, 0.86);
    vec3 sky = vec3(0.86, 0.92, 0.99);

    vec3 col = base;
    col = mix(col, lavender, smoothstep(0.35, 0.8, n1) * 0.55);
    col = mix(col, peach, smoothstep(0.40, 0.85, n2) * 0.45);
    col = mix(col, sky, smoothstep(0.50, 0.90, n3) * 0.35);

    float vignette = 1.0 - smoothstep(0.4, 1.05, length(p));
    col = mix(base, col, vignette * 0.95);

    float reveal = smoothstep(0.0, 1.0, uReveal);
    col = mix(base, col, reveal);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function Plane({ revealRef }) {
  const matRef = useRef();
  const mouse = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uReveal: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!matRef.current) return;
    const { x, y } = state.pointer;
    target.current.set(x, y);
    mouse.current.lerp(target.current, 0.04);
    matRef.current.uniforms.uTime.value += delta;
    matRef.current.uniforms.uMouse.value.copy(mouse.current);
    const desired = revealRef?.current ?? 1;
    const cur = matRef.current.uniforms.uReveal.value;
    matRef.current.uniforms.uReveal.value = cur + (desired - cur) * 0.05;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function HeroBackground({ revealRef }) {
  return (
    <Canvas
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 1], fov: 50 }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Plane revealRef={revealRef} />
    </Canvas>
  );
}
