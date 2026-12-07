"use client";

import { useEffect, useState } from "react";
import { ROLES } from "../data";

export default function RoleTyper() {
  const [text, setText] = useState(ROLES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    (async () => {
      let i = 0;
      while (!dead) {
        const word = ROLES[i % ROLES.length];
        for (let n = word.length; n >= 0 && !dead; n--) {
          setText(word.slice(0, n));
          await sleep(28);
        }
        i++;
        const next = ROLES[i % ROLES.length];
        for (let n = 1; n <= next.length && !dead; n++) {
          setText(next.slice(0, n));
          await sleep(55);
        }
        await sleep(2000);
      }
    })();

    return () => {
      dead = true;
    };
  }, []);

  return <span>{text}</span>;
}
