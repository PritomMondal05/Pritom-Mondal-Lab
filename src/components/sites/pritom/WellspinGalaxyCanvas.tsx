"use client";

import React, { useEffect, useRef } from "react";

interface GalaxyCanvasProps {
  pointer: { x: number; y: number };
  scrollProgress: number;
  dimmed: boolean;
}

interface StarParticle {
  angle: number;
  radius: number;
  armOffset: number;
  zSpread: number;
  size: number;
  speed: number;
  alpha: number;
  hue: string;
}

/* --------------------------------------------------------------------------
   Full-Viewport 3D Spiral Galaxy Canvas (Wellspin v6-galaxy homage)
   -------------------------------------------------------------------------- */
export function WellspinGalaxyCanvas({
  pointer,
  scrollProgress,
  dimmed,
}: GalaxyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointer);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    pointerRef.current = pointer;
  }, [pointer]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Deterministic spiral arms + ambient deep-space stars
    const PARTICLE_COUNT = 520;
    const arms = 3;
    const palette = [
      "241, 244, 248",
      "190, 212, 238",
      "148, 178, 214",
      "255, 255, 255",
      "110, 218, 152",
    ];

    const particles: StarParticle[] = Array.from(
      { length: PARTICLE_COUNT },
      (_, i) => {
        const isAmbient = i >= PARTICLE_COUNT - 110;
        const arm = i % arms;
        const t = Math.pow(Math.random(), 0.72);
        const radius = isAmbient
          ? 0.25 + Math.random() * 1.1
          : 0.05 + t * 0.92;
        const spinAngle = radius * 4.4;
        const branchAngle = (arm / arms) * Math.PI * 2;
        const scatter = (Math.random() - 0.5) * (0.45 + radius * 0.55);

        return {
          angle: isAmbient
            ? Math.random() * Math.PI * 2
            : branchAngle + spinAngle + scatter,
          radius,
          armOffset: (Math.random() - 0.5) * 0.16,
          zSpread: (Math.random() - 0.5) * (isAmbient ? 0.9 : 0.24),
          size: isAmbient
            ? 0.7 + Math.random() * 1.15
            : 0.8 + (1 - radius * 0.5) * Math.random() * 2.1,
          speed: isAmbient
            ? 0.00018
            : 0.00035 + (1 - radius) * 0.00055,
          alpha: isAmbient
            ? 0.22 + Math.random() * 0.45
            : 0.28 + (1 - radius * 0.55) * 0.65,
          hue: palette[i % palette.length],
        };
      }
    );

    let rafId = 0;
    let time = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    const render = () => {
      if (!reducedMotion) {
        time += 1;
      }

      smoothPx += (pointerRef.current.x - smoothPx) * 0.045;
      smoothPy += (pointerRef.current.y - smoothPy) * 0.045;

      const sp = scrollRef.current;
      const zoomFactor = 1 + sp * 0.75;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + smoothPx * 28;
      const cy = height * 0.48 + smoothPy * 18;
      const maxDim = Math.max(width, height) * 0.62 * zoomFactor;

      // Soft luminous galactic core nebula
      const coreGrad = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        maxDim * 0.52
      );
      coreGrad.addColorStop(0, "rgba(186, 208, 232, 0.13)");
      coreGrad.addColorStop(0.35, "rgba(92, 118, 148, 0.07)");
      coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, width, height);

      // 3D tilt angles
      const tiltX = 1.06 + smoothPy * 0.18;
      const tiltY = smoothPx * 0.22;
      const cosTiltX = Math.cos(tiltX);
      const sinTiltX = Math.sin(tiltX);
      const cosTiltY = Math.cos(tiltY);
      const sinTiltY = Math.sin(tiltY);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const a = p.angle + time * p.speed;

        const x0 = Math.cos(a) * p.radius * maxDim;
        const y0 = Math.sin(a) * p.radius * maxDim;
        const z0 = p.zSpread * maxDim;

        // Rotate X (flatten into orbital plane)
        const y1 = y0 * cosTiltX - z0 * sinTiltX;
        const z1 = y0 * sinTiltX + z0 * cosTiltX;

        // Rotate Y (subtle horizontal perspective tilt)
        const x2 = x0 * cosTiltY + z1 * sinTiltY;
        const z2 = -x0 * sinTiltY + z1 * cosTiltY;

        const perspective = 950 / (950 + z2);
        const sx = cx + x2 * perspective;
        const sy = cy + y1 * perspective;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          continue;
        }

        const r = Math.max(0.45, p.size * perspective);
        const twinkle =
          0.78 + 0.22 * Math.sin(time * 0.025 + i * 1.7);
        const alpha = Math.min(1, p.alpha * perspective * twinkle);

        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500"
      style={{ opacity: dimmed ? 0.32 : 1 }}
    />
  );
}

/* --------------------------------------------------------------------------
   Inline Kinetic Dot-Orbital Canvas for Wellspin Hero Slot 1 (.sq-cv)
   -------------------------------------------------------------------------- */
export function SlotKineticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 96;
    canvas.width = size;
    canvas.height = size;

    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += 0.032;
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;

      // Subtle atmospheric ring glow
      const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, size * 0.5);
      bg.addColorStop(0, "rgba(60, 190, 105, 0.28)");
      bg.addColorStop(0.55, "rgba(120, 155, 196, 0.16)");
      bg.addColorStop(1, "rgba(12, 16, 22, 0.95)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, size, size);

      // Orbiting constellation rings (Wellspin spinning kinetic mark)
      const dots = 28;
      for (let i = 0; i < dots; i++) {
        const ratio = i / dots;
        const angle = ratio * Math.PI * 2 + t * 1.15;
        const ringR = 16 + Math.sin(t * 1.6 + ratio * Math.PI * 4) * 10;
        const x = cx + Math.cos(angle) * ringR;
        const y = cy + Math.sin(angle) * ringR * 0.72;
        const dotR = 1.4 + Math.cos(angle + t) * 0.8;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.8, dotR), 0, Math.PI * 2);
        ctx.fillStyle =
          i % 4 === 0
            ? "rgba(60, 190, 105, 0.95)"
            : "rgba(241, 244, 248, 0.88)";
        ctx.fill();
      }

      // Inner pulsing nucleus
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + Math.sin(t * 2) * 1.2, 0, Math.PI * 2);
      ctx.fillStyle = "#f1f2f3";
      ctx.fill();

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block"
    />
  );
}
