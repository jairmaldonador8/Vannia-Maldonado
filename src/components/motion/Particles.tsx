"use client";

import { useEffect, useRef } from "react";

type P = {
  fill: string;
  x: number;
  y: number;
  r: number;
  z: number; // depth layer 0.35 / 0.65 / 1 (far to near)
  vx: number;
  vy: number;
  ph: number;
  bokeh: boolean;
};

type Props = { className?: string; desktopCount?: number; mobileCount?: number };

const INK = "61,51,42";
const MOCHA = "177,154,123";
const PEACH = "226,178,148";
const LAYERS = [0.35, 0.65, 1] as const;

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Luxe dust: 3 depth layers (near = bigger, faster, stronger), a few soft bokeh discs, rare warm specks.
 * Canvas, dpr-aware, 30fps, runs only while on screen and the tab is visible; reacts to scroll velocity and
 * (fine pointers) repels from the cursor. Not rendered under prefers-reduced-motion.
 */
export function Particles({ className = "", desktopCount = 110, mobileCount = 45 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const count = finePointer && window.innerWidth >= 768 ? desktopCount : mobileCount;

    const parts: P[] = Array.from({ length: count }, (_, n) => {
      const z = LAYERS[n % 3];
      const bokeh = n % 11 === 0;
      const roll = Math.random();
      const col = roll < 0.1 ? MOCHA : roll < 0.16 ? PEACH : INK;
      const alpha = bokeh ? rand(0.07, 0.12) : col === INK ? rand(0.26, 0.45) * (0.65 + 0.35 * z) : rand(0.28, 0.45);
      return {
        fill: `rgba(${col},${alpha.toFixed(3)})`,
        x: Math.random(),
        y: Math.random(),
        r: bokeh ? rand(4, 8) * (0.7 + 0.3 * z) : rand(1.2, 2.8) * (0.6 + 0.4 * z),
        z,
        vx: rand(-0.004, 0.004) * z,
        vy: -rand(0.004, 0.011) * z,
        ph: Math.random() * Math.PI * 2,
        bokeh,
      };
    });

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let visible = false;
    let raf = 0;
    let last = 0;
    let lastScroll = window.scrollY;
    let vel = 0;
    const mouse = { x: -9999, y: -9999 };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - last < 33) return; // 30fps is plenty for slow dust
      const dt = Math.min(0.05, (t - last) / 1000 || 0.033);
      last = t;
      const sy = window.scrollY;
      vel += (sy - lastScroll - vel) * 0.12;
      lastScroll = sy;
      const push = Math.max(-40, Math.min(40, vel)) * 0.0009;

      let cx = -9999;
      let cy = -9999;
      if (finePointer && mouse.x > -9000) {
        const r = canvas.getBoundingClientRect();
        cx = mouse.x - r.left;
        cy = mouse.y - r.top;
      }

      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.ph += dt * 0.4 * p.z;
        p.x += (p.vx + Math.sin(p.ph) * 0.0014 * p.z) * dt * 7;
        p.y += (p.vy - push * p.z) * dt * 7;
        if (p.y < -0.03) p.y = 1.03;
        else if (p.y > 1.03) p.y = -0.03;
        if (p.x < -0.03) p.x = 1.03;
        else if (p.x > 1.03) p.x = -0.03;

        let px = p.x * w;
        let py = p.y * h;
        const dx = px - cx;
        const dy = py - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 < 22500) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 150) * 26 * p.z;
          px += (dx / d) * f;
          py += (dy / d) * f;
        }
        if (p.bokeh) {
          const g = ctx.createRadialGradient(px, py, 0, px, py, p.r);
          g.addColorStop(0, p.fill);
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = p.fill;
        }
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const sync = () => {
      const run = visible && !document.hidden;
      if (run && !raf) {
        last = performance.now();
        lastScroll = window.scrollY;
        vel = 0;
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [desktopCount, mobileCount]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden ${className}`} />;
}
