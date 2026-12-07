"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SHOP } from "@/lib/shop";

/** Real PoTiPa Instagram posts (posters and photos from the shop's own account). */
const POSTS: { src: string; alt: string }[] = [
  { src: "/img/insta/ig-01.webp", alt: "Sueño de frambuesa" },
  { src: "/img/insta/ig-02.webp", alt: "Tarta con decoración, corona y Happy Birthday" },
  { src: "/img/insta/ig-03.webp", alt: "Tarta de fresas" },
  { src: "/img/insta/ig-04.webp", alt: "Delicia de pistacho" },
  { src: "/img/insta/ig-05.webp", alt: "Tarta de boda con rosas" },
  { src: "/img/insta/ig-06.webp", alt: "Tarta bomba" },
  { src: "/img/insta/ig-07.webp", alt: "Magia de arándano" },
  { src: "/img/insta/ig-08.webp", alt: "Red velvet Felicidades Alexa" },
  { src: "/img/insta/ig-09.webp", alt: "Tarta de boda azul y dorada" },
  { src: "/img/insta/ig-10.webp", alt: "Gran caramelo" },
  { src: "/img/insta/ig-11.webp", alt: "Tarta personalizada Olivia" },
  { src: "/img/insta/ig-12.webp", alt: "Tarta de boda de tres pisos" },
  { src: "/img/insta/ig-13.webp", alt: "Besos de fresa y lima" },
  { src: "/img/insta/ig-14.webp", alt: "Tiramisú" },
];
const N = POSTS.length;
const VISIBLE = 3; // cards shown on each side of the centre one

function IgIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function InstaCarousel({ labels }: { labels: { prev: string; next: string; open: string } }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const go = useCallback((dir: number) => setActive((a) => (a + dir + N) % N), []);

  // gentle autoplay; stops on hover/focus, hidden tab and reduced motion
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) go(1); }, 3800);
    return () => clearInterval(id);
  }, [paused, go]);

  return (
    <div
      className="relative select-none"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
    >
      <div
        className="relative mx-auto h-[calc(var(--w)*1.25+36px)] touch-pan-y overflow-hidden [--step:min(34vw,150px)] [--w:min(56vw,250px)] md:[--step:190px] md:[--w:290px]"
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false }; }}
        onLostPointerCapture={() => {}}
        onPointerMove={(e) => { const d = drag.current; if (d && Math.abs(e.clientX - d.x) > 8) d.moved = true; }}
        onPointerUp={(e) => { const d = drag.current; if (d && Math.abs(e.clientX - d.x) > 40) go(e.clientX < d.x ? 1 : -1); setTimeout(() => { drag.current = null; }, 0); }}
        onPointerCancel={() => { drag.current = null; }}
        aria-roledescription="carousel"
      >
        {POSTS.map((p, i) => {
          let d = i - active;
          if (d > N / 2) d -= N;
          if (d < -N / 2) d += N;
          const a = Math.abs(d);
          const hidden = a > VISIBLE;
          const scale = 1 - Math.min(a, VISIBLE + 1) * 0.13;
          return (
            <a
              key={p.src}
              href={SHOP.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={d === 0 ? `${labels.open}: ${p.alt}` : p.alt}
              aria-hidden={hidden || undefined}
              tabIndex={d === 0 ? 0 : -1}
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onClick={(e) => { if (drag.current?.moved || d !== 0) { e.preventDefault(); if (d !== 0 && !drag.current?.moved) setActive(i); } }}
              className="absolute left-1/2 top-1/2 block aspect-[4/5] w-[var(--w)] overflow-hidden rounded-[1.4rem] bg-stage-2 shadow-[0_18px_40px_-18px_rgb(60_30_25/.45)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] will-change-transform"
              style={{
                transform: `translate(-50%, -50%) translateX(calc(var(--step) * ${d})) scale(${scale})`,
                zIndex: 20 - a,
                opacity: hidden ? 0 : 1,
                pointerEvents: hidden ? "none" : undefined,
              }}
            >
              <Image src={p.src} alt="" fill sizes="(min-width: 768px) 290px, 56vw" className="object-cover" draggable={false} priority={false} />
              <span aria-hidden className={`absolute inset-0 bg-white transition-opacity duration-500 ${d === 0 ? "opacity-0" : "opacity-15"}`} />
              <IgIcon className="absolute bottom-3 right-3 h-5 w-5 text-white drop-shadow-[0_1px_2px_rgb(0_0_0/.5)]" />
            </a>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button onClick={() => go(-1)} aria-label={labels.prev} className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/20 transition hover:border-cocoa/50">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span className="w-14 text-center text-sm tabular-nums text-black/65" aria-live="polite">{active + 1} / {N}</span>
        <button onClick={() => go(1)} aria-label={labels.next} className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/20 transition hover:border-cocoa/50">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
