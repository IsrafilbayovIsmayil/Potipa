"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { t, type Locale } from "@/lib/i18n";
import { CAKE_IMG } from "@/lib/cakes";

const MS = 7000;

type Slide = { script: string; title: string; word: string; cake: keyof typeof CAKE_IMG; href: string; cta: string };

/**
 * First screen. Each slide shows one real cake WHOLE (object-contain, never cropped), standing in front of a
 * blurred, enlarged copy of its own photo, so the light and colour around it are always its own.
 */
export default function HeroScene({ locale }: { locale: Locale }) {
  const d = t(locale);
  const slides: Slide[] = [
    { script: d.w_script, title: `${d.w_t1} ${d.w_t2}`, word: d.gw1, cake: "azul", href: "#contacto", cta: d.w_cta2 },
    { script: d.hs2, title: d.ht2, word: d.gw2, cake: "boda-100", href: "#contacto", cta: d.w_cta2 },
    { script: d.hs3, title: d.ht3, word: d.gw3, cake: "tarta-birthday", href: "#contacto", cta: d.w_cta2 },
    { script: d.hs4, title: d.ht4, word: d.gw4, cake: "red-velvet", href: `/${locale}/tartas`, cta: d.nav_cakes },
  ];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [done, setDone] = useState(false); // autoplay runs one full cycle, then the scene rests
  const advances = useRef(0);
  const root = useRef<HTMLElement>(null);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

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

  const onMove = (e: React.PointerEvent) => {
    if (still || e.pointerType !== "mouse" || !root.current) return;
    const r = root.current.getBoundingClientRect();
    root.current.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    root.current.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    root.current.style.setProperty("--sx", `${e.clientX - r.left}px`);
    root.current.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };
  const sx = useRef<number | null>(null);
  const cur = slides[i];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      onPointerMove={onMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); root.current?.style.setProperty("--px", "0"); root.current?.style.setProperty("--py", "0"); }}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (sx.current == null) return; const dx = e.changedTouches[0].clientX - sx.current; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); sx.current = null; }}
      className="relative isolate h-[calc(100svh-61px)] min-h-[600px] max-h-[940px] overflow-hidden bg-stage text-white [--px:0] [--py:0]"
    >
      {slides.map((sl, k) => {
        const img = CAKE_IMG[sl.cake];
        const on = k === i;
        return (
          <div key={k} aria-hidden={!on} className={`absolute inset-0 transition-opacity duration-[1300ms] ease-out ${on ? "z-10 opacity-100" : "z-0 opacity-0"}`}>
            {/* its own photo, blurred and enlarged, as the room around the cake */}
            <div className="absolute inset-[-8%] transition-transform duration-700 ease-out" style={{ transform: "translate(calc(var(--px) * -16px), calc(var(--py) * -10px))" }}>
              <Image src={img.src} alt="" fill priority={k === 0} sizes="40vw" className="hero-bg object-cover" />
            </div>
            {/* giant word standing behind the cake */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[16%] flex justify-center overflow-hidden px-2 transition-transform duration-500 ease-out md:bottom-[20%] md:justify-end md:pr-[3%]" style={{ transform: "translate(calc(var(--px) * -6px), 0)" }}>
              <span key={on ? `w${i}` : "w"} className={`giant-word ${on ? "word-in" : ""}`}>{sl.word}</span>
            </div>
            {/* the cake itself, whole */}
            <div className="absolute inset-x-4 bottom-[9%] top-[44%] transition-transform duration-500 ease-out md:inset-x-auto md:bottom-[7%] md:left-[45%] md:right-[2%] md:top-[6%]" style={{ transform: "translate(calc(var(--px) * 8px), calc(var(--py) * 4px))" }}>
              <div key={on ? `d${i}` : "d"} className={`flex h-full w-full items-center justify-center md:justify-end ${on ? "cakein" : ""}`}>
                <Image src={img.src} alt="" width={img.w} height={img.h} priority={k === 0} sizes="(min-width:768px) 55vw, 92vw" className="feather h-auto max-h-full w-auto max-w-full" />
              </div>
            </div>
          </div>
        );
      })}
      <div aria-hidden className="hero-spot pointer-events-none absolute inset-0 z-20" />
      <div aria-hidden className="lights-on pointer-events-none absolute inset-0 z-40" />
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-black/55 via-black/10 to-transparent md:bg-gradient-to-r md:from-black/60 md:via-black/15 md:to-transparent" />

      <div className="relative z-30 mx-auto flex h-full max-w-6xl flex-col px-5 pt-8 md:justify-center md:pt-0">
        <div key={`t${i}`} className="max-w-xl text-center md:-mt-10 md:max-w-[44%] md:text-left">
          <p className="rise font-script text-3xl text-peach md:text-4xl">{cur.script}</p>
          <h1 className="rise mt-1 font-serif-d text-[2.6rem] leading-[1.02] [animation-delay:.08s] sm:text-6xl md:text-7xl lg:text-[5.4rem]">{cur.title}</h1>
          <div className="rise mt-5 flex justify-center gap-3 [animation-delay:.2s] md:mt-8 md:justify-start">
            <Link href={cur.href} className="btn bg-white px-7 text-cocoa transition-colors hover:bg-peach">{cur.cta}</Link>
            <span className="hidden sm:inline-flex"><Link href="#tartas" className="btn border border-white/60 px-7 text-white transition-colors hover:border-white hover:bg-white hover:text-cocoa">{d.col_title}</Link></span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pb-4">
          <div className="flex items-center gap-5">
            {slides.map((_, k) => (
              <button key={k} onClick={() => go(k)} aria-label={`${String(k + 1).padStart(2, "0")} de ${String(slides.length).padStart(2, "0")}`} aria-current={k === i}
                className={`group min-h-11 py-2.5 text-left text-xs tabular-nums transition-colors ${k === i ? "text-white" : "text-white/60 hover:text-white"}`}>
                {String(k + 1).padStart(2, "0")}
                <span className="mt-1.5 block h-px w-12 origin-left scale-x-[.67] overflow-hidden bg-white/25 transition-transform duration-300 group-hover:scale-x-100 md:w-16 md:scale-x-75">
                  {k === i && <span key={`p${i}${paused}`} className="block h-full origin-left bg-white" style={{ animation: paused || still || done ? "none" : `prog ${MS}ms linear both` }} />}
                </span>
              </button>
            ))}
          </div>
          <div className="hidden gap-2 md:flex">
            <button onClick={() => go(i - 1)} aria-label={d.prev} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-colors hover:border-white hover:bg-white hover:text-cocoa"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M15 6l-6 6 6 6" /></svg></button>
            <button onClick={() => go(i + 1)} aria-label={d.next} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-colors hover:border-white hover:bg-white hover:text-cocoa"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M9 6l6 6-6 6" /></svg></button>
          </div>
        </div>
      </div>
    </section>
  );
}
