"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* CARD 1 — Geodesic compass: two counter-rotating wireframe icospheres
   with a thin orbital ring that drifts across them. Slow, considered.   */
/* ------------------------------------------------------------------ */
function GeodesicCompass({ color }) {
  const outer = useRef();
  const inner = useRef();
  const ringRef = useRef();
  const dotRef = useRef();

  const ring = useMemo(() => {
    const segs = 220;
    const arr = new Float32Array((segs + 1) * 3);
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * 1.18;
      arr[i * 3 + 1] = Math.sin(a) * 1.18;
      arr[i * 3 + 2] = 0;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y = t * 0.18;
      outer.current.rotation.x = Math.sin(t * 0.22) * 0.35;
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.32;
      inner.current.rotation.z = t * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(t * 0.18) * 0.6 + 0.4;
      ringRef.current.rotation.y = t * 0.1;
    }
    if (dotRef.current) {
      const a = t * 0.6;
      dotRef.current.position.set(Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0);
    }
  });

  return (
    <group>
      <group ref={outer}>
        <lineSegments>
          <edgesGeometry args={[new THREE.IcosahedronGeometry(0.95, 2)]} />
          <lineBasicMaterial color={color} transparent opacity={0.62} />
        </lineSegments>
      </group>
      <group ref={inner}>
        <lineSegments>
          <edgesGeometry args={[new THREE.IcosahedronGeometry(0.55, 1)]} />
          <lineBasicMaterial color={color} transparent opacity={0.85} />
        </lineSegments>
      </group>
      <group ref={ringRef}>
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={ring}
              count={ring.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.32} />
        </line>
        <mesh ref={dotRef}>
          <circleGeometry args={[0.025, 24]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* CARD 2 — Curl-noise field: a thousand particles flowing through a
   procedural vector field, like ink suspended in water. Trails via
   gradual position decay (no allocation cost).                          */
/* ------------------------------------------------------------------ */
function curl(x, y, z, t) {
  const e = 0.0009;
  const n = (px, py, pz) =>
    Math.sin(px * 1.7 + t * 0.5) * Math.cos(py * 1.3 + t * 0.4) +
    Math.sin(pz * 1.4 - t * 0.3) * 0.6;
  const dx = (n(x, y + e, z) - n(x, y - e, z)) / (2 * e) -
    (n(x, y, z + e) - n(x, y, z - e)) / (2 * e);
  const dy = (n(x, y, z + e) - n(x, y, z - e)) / (2 * e) -
    (n(x + e, y, z) - n(x - e, y, z)) / (2 * e);
  const dz = (n(x + e, y, z) - n(x - e, y, z)) / (2 * e) -
    (n(x, y + e, z) - n(x, y - e, z)) / (2 * e);
  return [dx, dy, dz];
}

function InkField({ color }) {
  const ref = useRef();
  const count = 900;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 0.9 + 0.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) * 0.6;
    }
    return arr;
  }, []);

  const sizes = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = 0.55 + Math.random() * 0.5;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * 0.6;
    const arr = ref.current.geometry.attributes.position.array;
    const speed = 0.0042;
    for (let i = 0; i < count; i++) {
      const x = arr[i * 3];
      const y = arr[i * 3 + 1];
      const z = arr[i * 3 + 2];
      const [dx, dy, dz] = curl(x, y, z, t);
      arr[i * 3] += dx * speed;
      arr[i * 3 + 1] += dy * speed;
      arr[i * 3 + 2] += dz * speed * 0.6;

      // Reset particles that drift too far — keeps the cloud bounded
      const d2 =
        arr[i * 3] * arr[i * 3] +
        arr[i * 3 + 1] * arr[i * 3 + 1] +
        arr[i * 3 + 2] * arr[i * 3 + 2];
      if (d2 > 1.8) {
        const r = 0.3 + Math.random() * 0.3;
        const theta = Math.random() * Math.PI * 2;
        arr[i * 3] = Math.cos(theta) * r;
        arr[i * 3 + 1] = Math.sin(theta) * r;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = t * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={sizes}
          count={count}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.013}
        sizeAttenuation
        transparent
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* CARD 3 — Lissajous plotter: a single live curve being drawn in 3D
   parametric space with a trailing head dot that traces the path.
   Like a precision instrument inscribing a record.                      */
/* ------------------------------------------------------------------ */
function Lissajous({ color }) {
  const lineRef = useRef();
  const headRef = useRef();
  const count = 800;
  const positions = useMemo(() => new Float32Array(count * 3), []);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const t = clock.elapsedTime;

    // Slowly morph the frequencies so the curve breathes
    const a = 3 + Math.sin(t * 0.08) * 0.6;
    const b = 4 + Math.cos(t * 0.07) * 0.5;
    const c = 5 + Math.sin(t * 0.05 + 1.4) * 0.5;
    const phaseA = t * 0.18;
    const phaseB = t * 0.21 + 1.2;
    const phaseC = t * 0.15 + 2.4;
    const r = 0.92;

    for (let i = 0; i < count; i++) {
      const u = (i / count) * Math.PI * 2;
      positions[i * 3] = Math.sin(a * u + phaseA) * r;
      positions[i * 3 + 1] = Math.sin(b * u + phaseB) * r * 0.85;
      positions[i * 3 + 2] = Math.sin(c * u + phaseC) * r * 0.5;
    }
    lineRef.current.geometry.attributes.position.needsUpdate = true;
    lineRef.current.rotation.y = t * 0.08;
    lineRef.current.rotation.x = Math.sin(t * 0.06) * 0.25;

    // Head dot rides along the curve
    const headIndex = Math.floor((t * 50) % count);
    if (headRef.current) {
      headRef.current.position.set(
        positions[headIndex * 3],
        positions[headIndex * 3 + 1],
        positions[headIndex * 3 + 2]
      );
      // mirror parent rotation
      headRef.current.rotation.copy(lineRef.current.rotation);
    }
  });

  return (
    <group>
      <line ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={count}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.85} />
      </line>
      <group ref={headRef}>
        <mesh>
          <sphereGeometry args={[0.025, 16, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.18} />
        </mesh>
      </group>
    </group>
  );
}

const SHAPES = {
  geodesic: GeodesicCompass,
  ink: InkField,
  lissajous: Lissajous,
};

export default function StackCardCanvas({ kind = "geodesic", color = "#0e0e0c" }) {
  const Cmp = SHAPES[kind] || GeodesicCompass;
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 2.2], fov: 55 }}
      style={{ width: "100%", height: "100%" }}
    >
      <Cmp color={color} />
    </Canvas>
  );
}
