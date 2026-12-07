"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean };

const ACCENT = "0,210,106";
const INK = "34,34,34";

export default function NeuralCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let mx = -999;
    let my = -999;
    let visible = true;
    let raf = 0;
    let pts: Point[] = [];

    const size = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(95, (w * h) / 15000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        hot: Math.random() < 0.35,
      }));
    };

    const draw = () => {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i];
          if (!reduced) {
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < 0 || a.x > w) a.vx *= -1;
            if (a.y < 0 || a.y > h) a.vy *= -1;
            const dx = a.x - mx;
            const dy = a.y - my;
            const dd = dx * dx + dy * dy;
            if (dd < 22500) {
              const f = (1 - Math.sqrt(dd) / 150) * 0.6;
              a.x += dx * f * 0.04;
              a.y += dy * f * 0.04;
            }
          }
          for (let j = i + 1; j < pts.length; j++) {
            const b = pts[j];
            const ex = a.x - b.x;
            const ey = a.y - b.y;
            const d2 = ex * ex + ey * ey;
            if (d2 < 19600) {
              const o = 1 - Math.sqrt(d2) / 140;
              const hot = a.hot || b.hot;
              ctx.strokeStyle = `rgba(${hot ? ACCENT : INK},${o * (hot ? 0.75 : 0.36)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
          const mdx = a.x - mx;
          const mdy = a.y - my;
          if (mdx * mdx + mdy * mdy < 26000) {
            ctx.strokeStyle = `rgba(${ACCENT},0.7)`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
          ctx.fillStyle = `rgb(${a.hot ? ACCENT : INK})`;
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.hot ? a.r + 0.6 : a.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = -999;
      my = -999;
    };
    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
    });

    size();
    io.observe(cv);
    window.addEventListener("resize", size);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas id="net" ref={ref} aria-hidden="true" />;
}
