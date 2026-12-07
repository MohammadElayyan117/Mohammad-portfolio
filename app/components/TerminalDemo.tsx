"use client";

import { useEffect, useState } from "react";
import { DEMOS, type Demo } from "../data";

type View = {
  q: string;
  status: { label: string; text: string } | null;
  chips: string[];
  ans: string;
  meta: Demo | null;
};

const complete = (d: Demo): View => ({
  q: d.q,
  status: { label: "retrieved", text: `${d.n} chunks from ChromaDB` },
  chips: d.c,
  ans: d.a,
  meta: d,
});

export default function TerminalDemo() {
  const [v, setV] = useState<View>(complete(DEMOS[0]));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    (async () => {
      await sleep(3600);
      let k = 1;
      while (!dead) {
        const d = DEMOS[k % DEMOS.length];
        k++;
        setV({ q: "", status: null, chips: [], ans: "", meta: null });
        for (let i = 1; i <= d.q.length && !dead; i++) {
          const q = d.q.slice(0, i);
          setV((p) => ({ ...p, q }));
          await sleep(28);
        }
        await sleep(350);
        setV((p) => ({ ...p, status: { label: "searching", text: "ChromaDB ..." } }));
        await sleep(700);
        setV((p) => ({
          ...p,
          status: { label: "retrieved", text: `${d.n} chunks from ChromaDB` },
          chips: d.c,
        }));
        await sleep(600);
        for (let j = 1; j <= d.a.length && !dead; j++) {
          const ans = d.a.slice(0, j);
          setV((p) => ({ ...p, ans }));
          await sleep(16);
        }
        setV((p) => ({ ...p, meta: d }));
        await sleep(3800);
      }
    })();

    return () => {
      dead = true;
    };
  }, []);

  return (
    <div
      className="term"
      role="img"
      aria-label="Animated sample of a local RAG assistant answering a question with cited sources"
    >
      <div className="top">
        <i />
        <i />
        <i />
        <span>local-rag-assistant · ollama</span>
      </div>
      <div className="body">
        <div className="q">{v.q}</div>
        {v.status && (
          <div className="st">
            <em>{v.status.label}</em> {v.status.text}
          </div>
        )}
        {v.chips.length > 0 && (
          <div className="chips">
            {v.chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        )}
        {v.ans && <div className="ans">{v.ans}</div>}
        {v.meta && (
          <div className="meta">
            <span>
              faithfulness <b>{v.meta.f}</b>
            </span>
            <span>
              latency <b>{v.meta.l}</b>
            </span>
            <span>100% local</span>
          </div>
        )}
      </div>
    </div>
  );
}
