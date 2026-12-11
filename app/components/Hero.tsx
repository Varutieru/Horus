import Image from "next/image";

/** Hero: the supplied logo asset (wordmark plus flare) wipes in. Nothing is layered on top of it. */
export function Hero() {
  return (
    <header className="hero">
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
      </div>

      <p className="hero__brand">Humaniora Digital</p>
      <p className="hero__lede">
        <mark>Uncover</mark> AI-generated content with integrated cutting-edge detection you can
        trust
      </p>
    </header>
  );
}
