"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Region = {
  id: string;
  kind: "Image" | "Audio" | "Video";
  name: string;
  score: number;
  label: string;
  box: { l: number; t: number; w: number; h: number } | null;
};

/* Sample data for the demo. Replace with the scan API response. */
const REGIONS: Region[] = [
  { id: "img", kind: "Image", name: "portrait_hero.jpg", score: 94, label: "AI-generated", box: { l: 31, t: 10, w: 38, h: 50 } },
  { id: "aud", kind: "Audio", name: "voice_clip 0:14", score: 81, label: "Synthetic voice", box: null },
  { id: "vid", kind: "Video", name: "b_roll.mp4 0:07", score: 23, label: "Likely authentic", box: { l: 6, t: 66, w: 88, h: 26 } },
];

const WAVE = Array.from({ length: 34 }, (_, i) => Math.round(24 + 70 * Math.abs(Math.sin(i * 0.72) * Math.cos(i * 0.29))));

/**
 * Real-time scanning + report, drawn in the vocabulary of an editor inspector:
 * a live preview with detection boxes, a layer-style list of detected regions,
 * a verification badge, and a review-and-act footer.
 */
export function ScanPanel() {
  const [active, setActive] = useState(0);
  const [reported, setReported] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % REGIONS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!reported) return;
    const id = setTimeout(() => setReported(false), 3400);
    return () => clearTimeout(id);
  }, [reported]);

  const current = REGIONS[active];

  return (
    <section className="panel" aria-label="Live scan preview, sample data">
      <div className="panel__bar">
        <Image src="/brand/horus-mark.svg" alt="" width={14} height={14} unoptimized />
        <span>horus/scan</span>
        <span className="panel__sample">sample data</span>
        <span className="panel__status">
          <i className="live-dot" aria-hidden="true" />
          live
        </span>
      </div>
      <div className="scan__url">
        <span>newsfeed.example/post/4821</span>
        <span>3 items</span>
      </div>

      <div className="scan__view" aria-hidden="true">
        <i className="scan__line" />
        {REGIONS.map((r, i) =>
          r.box ? (
            <div
              key={r.id}
              className="scan__box"
              style={{
                left: `${r.box.l}%`,
                top: `${r.box.t}%`,
                width: `${r.box.w}%`,
                height: `${r.box.h}%`,
                opacity: i === active ? 1 : 0,
              }}
            >
              <span>
                {r.kind} {r.score}%
              </span>
            </div>
          ) : null,
        )}
      </div>

      <div className={`scan__wave${current.kind === "Audio" ? " is-active" : ""}`} aria-hidden="true">
        {WAVE.map((h, i) => (
          <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
        ))}
      </div>

      <div className="scan__layers" role="group" aria-label="Detected regions">
        {REGIONS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            className="scan__layer"
            aria-pressed={i === active}
            onClick={() => {
              paused.current = true;
              setActive(i);
            }}
          >
            <span className="scan__kind">{r.kind}</span>
            <span>
              <span className="scan__name">
                {r.name}, {r.label.toLowerCase()}
              </span>
              <span className="scan__bar" aria-hidden="true">
                <i style={{ "--w": `${r.score}%` } as React.CSSProperties} />
              </span>
            </span>
            <span className="scan__score">{r.score}%</span>
          </button>
        ))}
      </div>

      <div className="panel__foot">
        <span className="badge">
          <svg viewBox="0 0 16 16" fill="none" stroke="#ff6339" strokeWidth="1.6" aria-hidden="true">
            <path d="M8 1.5 13.5 3.7v4c0 3.3-2.3 5.6-5.5 6.8C4.8 13.3 2.5 11 2.5 7.7v-4L8 1.5Z" />
            <path d="m5.6 8 1.8 1.8 3-3.4" />
          </svg>
          3 models agree
        </span>
        <button type="button" className="btn-sm" onClick={() => (paused.current = false)}>
          Rescan
        </button>
        <button
          type="button"
          className="btn-sm btn-sm--solid"
          aria-pressed={reported}
          onClick={() => setReported(true)}
        >
          {reported ? "Reported" : "Report"}
        </button>
      </div>

      {reported && (
        <p className="toast" role="status">
          Report sent to the community queue.
        </p>
      )}
    </section>
  );
}
