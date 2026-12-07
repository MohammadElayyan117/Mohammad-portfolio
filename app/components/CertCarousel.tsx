"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";
import { CERTS } from "../data";

export default function CertCarousel() {
  const car = useRef<HTMLDivElement>(null);

  const step = (dir: number) => {
    const el = car.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 20), behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      <div className="car" ref={car} tabIndex={0} aria-label="Certificates" onKeyDown={onKey}>
        {CERTS.map((c) => (
          <figure key={c.src}>
            <div className="ci">
              <Image src={c.src} alt={c.alt} fill sizes="(max-width: 700px) 82vw, 420px" />
            </div>
            <figcaption>{c.label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="cn">
        <button type="button" aria-label="Previous certificate" onClick={() => step(-1)}>
          ← Prev
        </button>
        <button type="button" aria-label="Next certificate" onClick={() => step(1)}>
          Next →
        </button>
      </div>
    </>
  );
}
