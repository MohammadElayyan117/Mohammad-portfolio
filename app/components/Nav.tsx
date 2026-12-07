"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, RESUME, WA } from "../data";

export default function Nav() {
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    [...NAV.map((n) => n.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    const updateBar = () => {
      const h = document.documentElement;
      if (bar.current) {
        const max = h.scrollHeight - h.clientHeight || 1;
        bar.current.style.width = `${(h.scrollTop / max) * 100}%`;
      }
    };
    const onScroll = () => {
      updateBar();
      if (document.documentElement.scrollTop < 260) setActive("");
    };
    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      spy.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>("a.on");
    const box = navRef.current;
    if (el && box && box.scrollWidth > box.clientWidth) {
      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <>
      <div id="bar" ref={bar} />
      <nav aria-label="Main" ref={navRef}>
        <a className="logo" href="#top" aria-label="Home">
          ME
        </a>
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`l${n.hide ? " h" : ""}${active === n.id ? " on" : ""}`}
            aria-current={active === n.id ? "true" : undefined}
          >
            {n.label}
          </a>
        ))}
        <a className="l h" href={RESUME} target="_blank" rel="noreferrer">
          Resume
        </a>
        <a className="talk" href={WA} target="_blank" rel="noreferrer">
          {"Let's talk"}
        </a>
      </nav>
    </>
  );
}
