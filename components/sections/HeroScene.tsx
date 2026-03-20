'use client';

/**
 * HeroScene — Neural network particle system with dynamic connections.
 *
 * Architecture:
 * - NeuralNetwork: 200 nodes (100 mobile) with sin-based organic drift,
 *   connected by distance-threshold lines that pulse and fade.
 * - CameraRig: Smooth mouse parallax + slow orbital drift.
 * - Canvas: Transparent alpha channel, linear fog for depth layering.
 *
 * Dynamically imported (ssr: false) from HeroSection.
 */

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ═══════════════════════════════════════════════════════════════════════
   Soft particle texture — generated at runtime via Canvas API.
   Creates a radial gradient circle used as a PointsMaterial map
   so particles render as soft glowing orbs (not hard squares).
   ═══════════════════════════════════════════════════════════════════════ */
function createGlowTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const c = size / 2;
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.12, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.25)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.04)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/* ═══════════════════════════════════════════════════════════════════════
   NeuralNetwork — Nodes (particles) + Edges (dynamic line connections).

   Each frame:
   1. Animate node positions with per-axis sin waves (organic drift)
   2. Iterate all pairs, connect nodes within distance threshold
   3. Limit connections per node to prevent visual clutter
   4. Line color brightness encodes opacity (fades with distance)
   5. Lines pulse subtly via sin modulation
   ═══════════════════════════════════════════════════════════════════════ */
function NeuralNetwork({
  nodeCount = 200,
  threshold = 2.8,
  maxPerNode = 5,
}: {
  nodeCount?: number;
  threshold?: number;
  maxPerNode?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  // Soft glow texture for nodes
  const glowMap = useMemo(() => createGlowTexture(), []);

  // ── Static per-node data (generated once) ──────────────────────────
  const { bases, speeds, phases, nodeColors } = useMemo(() => {
    const bp = new Float32Array(nodeCount * 3);
    const sp = new Float32Array(nodeCount * 3);
    const ph = new Float32Array(nodeCount * 3);
    const nc = new Float32Array(nodeCount * 3);

    const blue = new THREE.Color('#60A5FA');
    const violet = new THREE.Color('#A78BFA');
    const slate = new THREE.Color('#CBD5E1');
    const accent = new THREE.Color('#F97316');

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;

      // Distribute nodes across a 3D volume
      bp[i3] = (Math.random() - 0.5) * 14;     // x: ±7
      bp[i3 + 1] = (Math.random() - 0.5) * 9;  // y: ±4.5
      bp[i3 + 2] = (Math.random() - 0.5) * 6;  // z: ±3

      // Per-axis animation speed & phase for organic, non-uniform drift
      sp[i3] = 0.12 + Math.random() * 0.18;
      sp[i3 + 1] = 0.10 + Math.random() * 0.16;
      sp[i3 + 2] = 0.08 + Math.random() * 0.14;
      ph[i3] = Math.random() * Math.PI * 2;
      ph[i3 + 1] = Math.random() * Math.PI * 2;
      ph[i3 + 2] = Math.random() * Math.PI * 2;

      // Color: blue(30%), violet(25%), white(35%), orange accent(10%)
      const r = Math.random();
      const col = r < 0.30 ? blue : r < 0.55 ? violet : r < 0.90 ? slate : accent;
      nc[i3] = col.r;
      nc[i3 + 1] = col.g;
      nc[i3 + 2] = col.b;
    }

    return { bases: bp, speeds: sp, phases: ph, nodeColors: nc };
  }, [nodeCount]);

  // Mutable position buffer — updated in-place each frame
  const positions = useMemo(() => new Float32Array(bases), [bases]);

  // ── Pre-allocated line segment buffers ──────────────────────────────
  // Each line segment = 2 vertices × 3 floats = 6 floats
  const MAX_LINES = 600;
  const linePositions = useMemo(() => new Float32Array(MAX_LINES * 6), []);
  const lineColors = useMemo(() => new Float32Array(MAX_LINES * 6), []);

  // Reusable per-frame connection counter (avoids GC pressure)
  const connCount = useRef(new Uint8Array(nodeCount));

  // Build line geometry manually so we can set initial drawRange to 0
  // (prevents a flash of zero-position lines on the first frame)
  const linesGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    geo.setDrawRange(0, 0);
    return geo;
  }, [linePositions, lineColors]);

  // ── Per-frame update ───────────────────────────────────────────────
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // 1. Animate node positions with per-axis sin/cos waves
    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      positions[i3] = bases[i3]
        + Math.sin(t * speeds[i3] + phases[i3]) * 0.45;
      positions[i3 + 1] = bases[i3 + 1]
        + Math.sin(t * speeds[i3 + 1] + phases[i3 + 1]) * 0.4;
      positions[i3 + 2] = bases[i3 + 2]
        + Math.cos(t * speeds[i3 + 2] + phases[i3 + 2]) * 0.2;
    }

    // Mark points geometry for GPU upload
    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // 2. Compute dynamic connections between nearby nodes
    connCount.current.fill(0);
    let lineIdx = 0;
    const threshSq = threshold * threshold;

    for (let i = 0; i < nodeCount && lineIdx < MAX_LINES; i++) {
      if (connCount.current[i] >= maxPerNode) continue;

      for (let j = i + 1; j < nodeCount && lineIdx < MAX_LINES; j++) {
        if (connCount.current[j] >= maxPerNode) continue;

        const i3 = i * 3;
        const j3 = j * 3;
        const dx = positions[i3] - positions[j3];
        const dy = positions[i3 + 1] - positions[j3 + 1];
        const dz = positions[i3 + 2] - positions[j3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < threshSq) {
          const dist = Math.sqrt(distSq);

          // Opacity fades as distance approaches threshold
          const distAlpha = 1.0 - dist / threshold;

          // Per-connection pulse: unique phase from node indices
          const pulse = 0.6 + 0.4 * Math.sin(t * 0.7 + (i * 7 + j * 13) * 0.1);

          // Final brightness (encodes opacity against dark background)
          const a = distAlpha * pulse * 0.35;

          // Write both endpoints of the line segment
          const idx = lineIdx * 6;
          linePositions[idx] = positions[i3];
          linePositions[idx + 1] = positions[i3 + 1];
          linePositions[idx + 2] = positions[i3 + 2];
          linePositions[idx + 3] = positions[j3];
          linePositions[idx + 4] = positions[j3 + 1];
          linePositions[idx + 5] = positions[j3 + 2];

          // Soft blue-violet line color, brightness = opacity
          lineColors[idx] = 0.35 * a;
          lineColors[idx + 1] = 0.45 * a;
          lineColors[idx + 2] = 0.85 * a;
          lineColors[idx + 3] = 0.35 * a;
          lineColors[idx + 4] = 0.45 * a;
          lineColors[idx + 5] = 0.85 * a;

          connCount.current[i]++;
          connCount.current[j]++;
          lineIdx++;
        }
      }
    }

    // Update line geometry and draw range
    linesGeo.attributes.position.needsUpdate = true;
    (linesGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    linesGeo.setDrawRange(0, lineIdx * 2); // 2 vertices per segment
  });

  return (
    <group>
      {/* ── Neural network nodes ── */}
      <points ref={pointsRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={glowMap}
          vertexColors
          size={0.15}
          sizeAttenuation
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* ── Dynamic connection edges ── */}
      <lineSegments geometry={linesGeo} frustumCulled={false}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={1}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   CameraRig — Smooth drift + mouse-based parallax.
   Creates cinematic depth without aggressive camera movement.
   ═══════════════════════════════════════════════════════════════════════ */
function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 8));

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Slow organic drift
    const driftX = Math.sin(t * 0.05) * 0.3;
    const driftY = Math.cos(t * 0.035) * 0.2;

    // Mouse parallax (subtle)
    target.current.set(
      pointer.x * 0.8 + driftX,
      pointer.y * 0.4 + driftY,
      8,
    );

    camera.position.lerp(target.current, 0.02);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ═══════════════════════════════════════════════════════════════════════
   HeroScene — Canvas wrapper.
   Detects mobile for performance tuning (fewer nodes, wider threshold).
   Linear fog creates natural depth layering on the dark background.
   ═══════════════════════════════════════════════════════════════════════ */
export default function HeroScene() {
  // Safe: this component is only rendered client-side (ssr: false)
  const isMobile = useMemo(() => window.innerWidth < 768, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 55 }}
      dpr={[1, isMobile ? 1 : 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      {/* Linear fog fades distant nodes/lines into the dark background */}
      <fog attach="fog" args={['#08080F', 4, 15]} />

      <Suspense fallback={null}>
        <CameraRig />
        <NeuralNetwork
          nodeCount={isMobile ? 100 : 200}
          threshold={isMobile ? 3.2 : 2.8}
          maxPerNode={isMobile ? 3 : 5}
        />
      </Suspense>
    </Canvas>
  );
}
