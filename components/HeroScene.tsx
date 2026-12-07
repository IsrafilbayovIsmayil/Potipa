"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { t, type Locale } from "@/lib/i18n";
import { CAKE_IMG } from "@/lib/cakes";
import { waLink } from "@/lib/wa";

const MS = 7000;

type Slide = { script: string; title: string; word: string; cake: keyof typeof CAKE_IMG; href: string; cta: string };

/**
 * First screen. Each slide shows one real cake WHOLE (cut out with its crown, flowers and stand), standing on
 * the salmon floor of the brand colour, with a giant word behind it like a set prop.
 */
export default function HeroScene({ locale }: { locale: Locale }) {
  const d = t(locale);
  const slides: Slide[] = [
    { script: d.w_script, title: `${d.w_t1} ${d.w_t2}`, word: d.gw1, cake: "boda-blanca", href: "#contacto", cta: d.w_cta2 },
    { script: d.hs2, title: d.ht2, word: d.gw2, cake: "boda-100", href: "#contacto", cta: d.w_cta2 },
    { script: d.hs3, title: d.ht3, word: d.gw3, cake: "tarta-birthday", href: `/${locale}/tartas/crear`, cta: d.build_cta },
    { script: d.hs4, title: d.ht4, word: d.gw4, cake: "red-velvet", href: waLink(d.wa_hi), cta: d.wa_order },
  ];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [done, setDone] = useState(false); // autoplay runs one full cycle, then the scene rests
  const advances = useRef(0);
  const root = useRef<HTMLElement>(null);
  const [prev, setPrev] = useState(-1);
  const go = useCallback((n: number) => setI((cur) => { setPrev(cur); return (n + slides.length) % slides.length; }), [slides.length]);

  useEffect(() => { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (paused || still || done) return;
    const id = setTimeout(() => {
      if (document.hidden) return;
      advances.current += 1;
      go(i + 1);
      if (advances.current >= slides.length) setDone(true);
    }, MS);
    return () => clearTimeout(id);
  }, [i, paused, still, done, go, slides.length]);

  const sx = useRef<number | null>(null);
  const cur = slides[i];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; setDone(true); }}
      onPointerDown={() => setDone(true)}
      onFocusCapture={() => setDone(true)}
      onTouchEnd={(e) => { if (sx.current == null) return; const dx = e.changedTouches[0].clientX - sx.current; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); sx.current = null; }}
      className="relative isolate h-[calc(100svh-61px-96px)] min-h-[560px] max-h-[820px] md:h-[calc(100svh-61px-120px)] overflow-hidden bg-stage text-cocoa"
    >
      {slides.map((sl, k) => {
        if (k !== i && k !== prev) return null; // only the current slide (and the one fading out) is rendered
        const img = CAKE_IMG[sl.cake];
        const on = k === i;
        return (
          <div key={k} aria-hidden={!on} className={`absolute inset-0 transition-opacity duration-[1300ms] ease-out ${on ? "z-10 opacity-100" : "z-0 opacity-0"}`}>
            {/* floor the cake stands on */}
            <div aria-hidden className="floor absolute inset-x-0 bottom-0 h-[24%]" />
            {/* giant word standing on the floor, behind the cake */}
            <div aria-hidden className="pointer-events-none absolute bottom-[24%] right-0 hidden justify-end overflow-hidden pr-[3%] md:left-[44%] md:flex">
              <span key={on ? `w${i}` : "w"} style={{ fontSize: `min(${Math.min(17, 80 / Math.max(4, sl.word.length)).toFixed(1)}vw, 18rem)` }} className={`giant-word ${on && prev !== -1 ? "word-in" : ""}`}>{sl.word}</span>
            </div>
            {/* the cake itself, whole, standing on the floor */}
            <div className="absolute inset-x-4 bottom-[13%] top-[40%] md:inset-x-auto md:bottom-[13%] md:left-[46%] md:right-[3%] md:top-[8%]">
              <div key={on ? `d${i}` : "d"} className={`relative flex h-full w-full items-end justify-center ${on && prev !== -1 ? "cakein" : ""}`}>
                <span aria-hidden className="contact-shadow absolute bottom-[-3%] left-1/2 h-[9%] w-[60%] -translate-x-1/2" />
                <Image src={img.src} alt="" width={img.w} height={img.h} priority={k === 0} sizes="(min-width:768px) 45vw, 80vw" className="relative h-auto max-h-full w-auto max-w-full" />
              </div>
            </div>
          </div>
        );
      })}
      <div aria-hidden className="stage-glow pointer-events-none absolute inset-0 z-[5]" />

      <div className="relative z-30 mx-auto flex h-full max-w-6xl flex-col px-5 pt-8 md:justify-center md:pt-0">
        <div key={`t${i}`} className="max-w-xl text-center md:-mt-10 md:max-w-[44%] md:text-left">
          <h1 className="rise font-serif-d text-[2.6rem] leading-[1.02] [animation-delay:.08s] sm:text-6xl md:text-7xl lg:text-[5.4rem]">{cur.title}</h1>
          <div className="rise mt-5 flex flex-wrap justify-center gap-2 [animation-delay:.2s] sm:gap-3 md:mt-8 md:justify-start">
            {cur.href.startsWith("http")
              ? <a href={cur.href} target="_blank" rel="noopener noreferrer" className="btn bg-coral px-5 text-white sm:px-7 transition-colors hover:bg-cocoa">{cur.cta}</a>
              : <Link href={cur.href} className="btn bg-coral px-5 text-white sm:px-7 transition-colors hover:bg-cocoa">{cur.cta}</Link>}
            <span className="inline-flex"><Link href="#tartas" className="btn border border-cocoa/30 px-5 text-cocoa sm:px-7 transition-colors hover:border-cocoa hover:bg-cocoa hover:text-white">{d.hero_see}</Link></span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pb-4">
          <div className="flex items-center gap-5">
            {slides.map((_, k) => (
              <button key={k} onClick={() => go(k)} aria-label={`${String(k + 1).padStart(2, "0")} de ${String(slides.length).padStart(2, "0")}`} aria-current={k === i}
                className={`group min-h-11 py-2.5 text-left text-xs tabular-nums transition-colors ${k === i ? "text-cocoa" : "text-cocoa/65 hover:text-cocoa"}`}>
                {String(k + 1).padStart(2, "0")}
                <span className="mt-1.5 block h-px w-12 origin-left scale-x-[.67] overflow-hidden bg-cocoa/20 transition-transform duration-300 group-hover:scale-x-100 md:w-16 md:scale-x-75">
                  {k === i && <span key={`p${i}${paused}`} className="block h-full origin-left bg-coral" style={{ animation: paused || still || done ? "none" : `prog ${MS}ms linear both` }} />}
                </span>
              </button>
            ))}
          </div>
          <div className="hidden gap-2 md:flex">
            <button onClick={() => go(i - 1)} aria-label={d.prev} className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/25 transition-colors hover:border-cocoa hover:bg-cocoa hover:text-white"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M15 6l-6 6 6 6" /></svg></button>
            <button onClick={() => go(i + 1)} aria-label={d.next} className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/25 transition-colors hover:border-cocoa hover:bg-cocoa hover:text-white"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M9 6l6 6-6 6" /></svg></button>
          </div>
        </div>
      </div>
    </section>
  );
}
