import Image from "next/image";

/** Hero: the wordmark wipes in, then the flare and the X ignite. The X then breathes slowly in place. */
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
