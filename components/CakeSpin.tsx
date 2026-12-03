"use client";
import { useEffect, useRef, useState } from "react";
import { t, type Locale } from "@/lib/i18n";

/** A real turntable clip of one of the shop's cakes. While pinned, scrolling scrubs it; dragging turns it too. */
export default function CakeSpin({ locale }: { locale: Locale }) {
  const d = t(locale);
  const clips = [
    { key: "lazos", label: d.spin_c1, src: "/video/giro.mp4", poster: "/video/giro-poster.jpg", alt: d.spin_alt },
    { key: "encaje", label: d.spin_c3, src: "/video/giro-encaje.mp4", poster: "/video/giro-encaje-poster.jpg", alt: d.spin_alt3 },
    { key: "obras", label: d.spin_c2, src: "/video/giro-obras.mp4", poster: "/video/giro-obras-poster.jpg", alt: d.spin_alt2 },
  ];
  const [c, setC] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);
  const drag = useRef<{ x: number; t: number } | null>(null);
  const target = useRef(0);
  const raf = useRef(0);

  useEffect(() => { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  // load the clip only when the section comes near
  useEffect(() => {
    const el = wrap.current, v = vid.current; if (!el || !v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.preload = "auto"; v.load(); io.disconnect(); } }, { rootMargin: "150px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // ease the playhead towards the target time so seeking feels like turning, not jumping
  const seek = (time: number) => {
    const v = vid.current; if (!v || !v.duration) return;
    target.current = Math.min(v.duration - 0.05, Math.max(0, time));
    cancelAnimationFrame(raf.current);
    const step = () => {
      if (!v) return;
      const diff = target.current - v.currentTime;
      if (Math.abs(diff) < 0.02) return;
      if (!v.seeking) v.currentTime = v.currentTime + diff * 0.35;
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (still) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking || drag.current) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = wrap.current, v = vid.current; if (!el || !v || !v.duration) return;
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
        seek(p * v.duration);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [still, ready]);

  return (
    <div ref={wrap} className={`relative bg-stage-2 ${still ? "" : "h-[240svh]"}`}>
      <section className={`${still ? "py-20" : "sticky top-[61px] h-[calc(100svh-61px)]"} relative overflow-hidden text-cocoa`}>
        <div aria-hidden className="stage-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid h-full max-w-6xl items-center gap-6 px-5 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          <div className="text-center md:text-left">
            <p className="font-script text-3xl text-coral md:text-4xl">{d.spin_kicker}</p>
            <h2 className="mt-1 font-serif-d text-4xl leading-[1.02] sm:text-5xl md:text-7xl">{d.spin_title}</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm text-cocoa/75 sm:text-base md:mx-0 md:mt-4 md:text-lg">{d.spin_sub}</p>
            <div role="tablist" aria-label={d.spin_title} className="mt-6 inline-flex rounded-full border border-black/15 p-1">
              {clips.map((cl, k) => (
                <button key={cl.key} role="tab" aria-selected={k === c} onClick={() => { setC(k); setReady(false); }}
                  className={`min-h-11 rounded-full px-4 text-sm transition-colors md:px-5 ${k === c ? "bg-cocoa text-white" : "text-cocoa/75 hover:text-cocoa"}`}>{cl.label}</button>
              ))}
            </div>
          </div>
          <div
            className="relative mx-auto h-[min(50svh,520px)] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[min(78svh,720px)]"
            onPointerDown={(e) => { const v = vid.current; if (!v) return; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); drag.current = { x: e.clientX, t: v.currentTime }; }}
            onPointerMove={(e) => { const v = vid.current; if (!drag.current || !v?.duration) return; seek(drag.current.t - ((e.clientX - drag.current.x) / 260) * (v.duration / 3)); }}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
          >
            <video
              ref={vid}
              key={clips[c].key}
              src={clips[c].src}
              poster={clips[c].poster}
              muted playsInline preload={c === 0 ? "none" : "auto"}
              onLoadedMetadata={() => setReady(true)}
              aria-label={clips[c].alt}
              className="h-full w-auto rounded-[28px] object-cover shadow-[0_40px_80px_-30px_var(--color-shadow)] ring-1 ring-black/5"
              controls={still}
            />
            <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-xs font-medium text-white [text-shadow:0_1px_3px_rgb(0_0_0/.6)]">{d.spin_hint}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
