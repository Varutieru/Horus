"use client";

import { useEffect, useRef } from "react";

/** A reticle that trails the pointer and widens over links and buttons. Fine pointers only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-on");
      const target = e.target as Element | null;
      el.classList.toggle("is-hot", !!target?.closest("a, button, [role='button']"));
    };
    const onLeave = () => el.classList.remove("is-on");

    const tick = () => {
      raf = requestAnimationFrame(tick);
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="reticle" aria-hidden="true">
      <svg viewBox="0 0 34 34" fill="none" stroke="#fff" strokeWidth="1.2">
        <circle cx="17" cy="17" r="12" />
        <path d="M17 1v8M17 25v8M1 17h8M25 17h8" />
      </svg>
    </div>
  );
}
