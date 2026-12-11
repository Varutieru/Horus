import Image from "next/image";

/** The supplied logo asset (wordmark plus flare), shown as is. The box matches the wordmark; the flare bleeds past it. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`wm ${className}`.trim()}>
      <Image
        className="wm__logo"
        src="/brand/ACCENT_LOGO.png"
        alt="Horus"
        width={1920}
        height={2060}
        sizes="100vw"
        quality={80}
      />
    </div>
  );
}
