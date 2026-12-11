"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Hero: the wordmark wipes in, the flare and X ignite, then the "eye" follows the pointer.
 * Without a pointer (touch, idle) the eye drifts on its own. All motion is driven by two CSS
 * variables (--mx, --my in [-1, 1]) so the markup stays declarative.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let visible = true;
    let lastMove = -Infinity;

    const onMove = (e: PointerEvent) => {
      tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.34) * 2.2));
      ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.4) * 2.2));
      lastMove = performance.now();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (now - lastMove > 2600) {
        tx = Math.sin(now / 2600) * 0.55;
        ty = Math.cos(now / 3400) * 0.35;
      }
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <header ref={ref} className="hero">
      <h1 className="sr-only">HORUS. Don&rsquo;t guess. Detect.</h1>

      <p className="hero__tag" aria-hidden="true">
        Don&rsquo;t guess.
        <b>Detect.</b>
      </p>

      <div className="hero__mark">
        <div className="hero__flare">
          <Image
            src="/brand/ACCENT_LOGO.png"
            alt=""
            width={1920}
            height={2060}
            sizes="100vw"
            quality={80}
            priority
          />
        </div>
        <div className="hero__glow" />
        <div className="hero__star">
          <div className="hero__star-inner">
            <Image
              src="/brand/HORUS.png"
              alt=""
              width={1908}
              height={1908}
              sizes="55vw"
              quality={85}
              priority
            />
          </div>
        </div>
      </div>

      <p className="hero__brand">Humaniora Digital</p>
      <p className="hero__lede">
        <mark>Uncover</mark> AI-generated content with integrated cutting-edge detection you can
        trust
      </p>
    </header>
  );
}
