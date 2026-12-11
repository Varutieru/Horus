"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  { t: "User input", d: "Submit content through the Horus website, the browser extension or the mobile app, by uploading files or pasting links." },
  { t: "Content pre-processing", d: "Horus validates the files, extracts available metadata and prepares the content for analysis." },
  { t: "Multimodal routing", d: "The content format is identified and sent to the right detection pipeline: image, video or audio." },
  { t: "AI detection engine", d: "Specialized models look for AI-generated patterns and signs of manipulation using visual, temporal and acoustic analysis." },
  { t: "Cross-validation and evidence analysis", d: "Outputs from several models are compared with metadata and provenance to find consistent signs of manipulation." },
  { t: "Confidence evaluation", d: "The collected evidence becomes a confidence score that shows how reliable the result is." },
  { t: "Detection report", d: "You get the classification, confidence levels, suspicious regions and the indicators behind them." },
  { t: "Community feedback", d: "Report suspicious content, share feedback and join discussions that keep the system honest." },
];

/** Scroll-driven walkthrough: the step in the middle of the screen lights up and turns the dial. */
export function Workflow() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="flow" style={{ "--step": active } as React.CSSProperties}>
      <div className="flow__sticky">
        <div className="flow__dial">
          <Image src="/brand/horus-mark.svg" alt="" width={382} height={382} unoptimized />
        </div>
        <p className="flow__count" aria-live="polite">
          Step <b>{String(active + 1).padStart(2, "0")}</b> of {String(STEPS.length).padStart(2, "0")}
        </p>
      </div>
      <ol className="flow__steps">
        {STEPS.map((s, i) => (
          <li key={s.t} data-step={i} className={`step${i === active ? " is-active" : ""}`}>
            <h3>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s.t}
            </h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
