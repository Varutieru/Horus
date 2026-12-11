import Image from "next/image";

/** Vector wordmark with the orange X laid over the O, matching the hero logo. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`wm ${className}`.trim()}>
      <Image src="/brand/horus-wordmark.svg" alt="Horus" width={1078} height={395} unoptimized />
      <Image
        className="wm__star"
        src="/brand/HORUS.png"
        alt=""
        width={1908}
        height={1908}
        sizes="40vw"
        quality={80}
      />
    </div>
  );
}
