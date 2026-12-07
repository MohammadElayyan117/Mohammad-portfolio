"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export default function TiltCard({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  const move = (e: PointerEvent<HTMLElement>) => {
    const c = ref.current;
    if (!c || e.pointerType !== "mouse") return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--mx", `${x * 100}%`);
    c.style.setProperty("--my", `${y * 100}%`);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      c.style.transform = `rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 5}deg)`;
    }
  };

  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <article
      ref={ref}
      className={`card tilt ${className}`.trim()}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </article>
  );
}
