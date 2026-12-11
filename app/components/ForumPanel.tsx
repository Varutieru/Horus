"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Vote = "ai" | "human" | null;

/**
 * Community forum + cross-validation vote. Voting is a real interaction: counts, the verdict bar
 * and the headline all follow the viewer's choice. Sample data only.
 */
export function ForumPanel() {
  const [ai, setAi] = useState(1118);
  const [human, setHuman] = useState(166);
  const [mine, setMine] = useState<Vote>(null);

  // Other people keep voting while you read.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (Math.random() < 0.82) setAi((n) => n + 1);
      else setHuman((n) => n + 1);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const cast = (v: Exclude<Vote, null>) => {
    setMine((prev) => {
      if (prev === v) {
        (v === "ai" ? setAi : setHuman)((n) => n - 1);
        return null;
      }
      if (prev) (prev === "ai" ? setAi : setHuman)((n) => n - 1);
      (v === "ai" ? setAi : setHuman)((n) => n + 1);
      return v;
    });
  };

  const total = ai + human;
  const pct = Math.round((ai / total) * 100);
  const leaning = pct >= 50 ? "AI-generated" : "Human-made";

  return (
    <section className="panel" aria-label="Community thread preview, sample data">
      <div className="panel__bar">
        <Image src="/brand/horus-mark.svg" alt="" width={14} height={14} unoptimized />
        <span>horus/community</span>
        <span className="panel__sample">sample data</span>
        <span className="panel__status">
          <i className="live-dot" aria-hidden="true" />
          synced
        </span>
      </div>

      <div className="forum__body">
        <div>
          <h3 className="forum__title">Is this campaign portrait AI-generated?</h3>
          <p className="forum__meta">thread #4821 · reported by 3 people · 14 replies</p>
        </div>

        <div className="verdict">
          <p className="verdict__word" aria-live="polite">
            <b>{leaning}</b>
          </p>
          <div className="verdict__bar" style={{ "--ai": `${pct}%` } as React.CSSProperties}>
            <i />
          </div>
          <div className="verdict__nums">
            <span>
              {pct}% say AI
            </span>
            <span>{total.toLocaleString("en-US")} votes</span>
          </div>
        </div>

        <div className="vote">
          <button type="button" className="btn-sm" aria-pressed={mine === "ai"} onClick={() => cast("ai")}>
            Looks AI-generated
          </button>
          <button type="button" className="btn-sm" aria-pressed={mine === "human"} onClick={() => cast("human")}>
            Looks human
          </button>
        </div>

        <div className="thread">
          <div className="reply">
            <p className="reply__who">
              <b>@lensmara</b> · 2h
            </p>
            <p>Skin texture repeats on both cheeks and the earring edge melts into the hair.</p>
          </div>
          <div className="reply reply--nested">
            <p className="reply__who">
              <b>@arkadia</b> · 1h
            </p>
            <p>Horus flagged the same region at 94%. Pulling the original upload now.</p>
          </div>
          <div className="reply">
            <p className="reply__who">
              <b>@studio_nine</b> · 40m
            </p>
            <p>Photographer says RAW exists. Waiting for the file.</p>
          </div>
          <div className="reply reply--nested">
            <p className="reply__who">
              <b>@arkadia</b> · 12m
            </p>
            <p>File received. Metadata shows no camera body. Marking as AI-generated.</p>
          </div>
        </div>
      </div>

      <div className="panel__foot">
        <span className="badge">
          <svg viewBox="0 0 16 16" fill="none" stroke="#ff6339" strokeWidth="1.6" aria-hidden="true">
            <path d="M8 1.5 13.5 3.7v4c0 3.3-2.3 5.6-5.5 6.8C4.8 13.3 2.5 11 2.5 7.7v-4L8 1.5Z" />
            <path d="m5.6 8 1.8 1.8 3-3.4" />
          </svg>
          Votes cross-checked with 3 models
        </span>
      </div>
    </section>
  );
}
