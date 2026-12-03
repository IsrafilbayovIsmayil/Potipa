"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { t, type Locale } from "@/lib/i18n";
import { productById, type Product } from "@/lib/products";
import { ProductModal, priceText } from "./ProductGrid";

/** House cakes in the shop's display case: cut-out cakes on glass shelves, a paper tag under each. */
type Cut = { id: string; src: string; w: number; h: number; fade?: boolean; scale?: number };
const CAKES: Cut[] = [
  { id: "red-velvet", src: "/img/cut/red-velvet.webp", w: 525, h: 546 },
  { id: "medovik", src: "/img/cut/medovik.webp", w: 536, h: 486 },
  { id: "ferrero", src: "/img/cut/ferrero.webp", w: 537, h: 555, fade: true },
  { id: "pistacho-frambuesa", src: "/img/cut/pistacho.webp", w: 516, h: 561 },
  { id: "tiramisu-grande", src: "/img/cut/tiramisu-grande.webp", w: 504, h: 597, fade: true },
  { id: "carrot-cake", src: "/img/cut/carrot.webp", w: 495, h: 490 },
  { id: "red-velvet-mini", src: "/img/cut/red-velvet-mini.webp", w: 1074, h: 1022, scale: 0.72 },
];

// View Transitions: the cake flies from the shelf into the detail sheet (Chromium, Safari 18); elsewhere it just opens.
export function withTransition(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
  doc.startViewTransition(() => flushSync(update));
}

export default function Vitrina({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [open, setOpen] = useState<{ p: Product; vt: string } | null>(null);
  const [per, setPer] = useState(4);
  useEffect(() => { const f = () => setPer(window.innerWidth >= 768 ? 4 : 2); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const shelves = Array.from({ length: Math.ceil(CAKES.length / per) }, (_, k) => CAKES.slice(k * per, k * per + per));
  return (
    <div className="vitrina relative overflow-hidden rounded-[28px] bg-stage text-white ring-1 ring-white/10" onPointerMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    }}>
      <div aria-hidden className="vitrina-light pointer-events-none absolute inset-0" />
      {shelves.map((row, s) => (
        <div key={s} className="relative px-4 pt-10 md:px-10 md:pt-14">
          <ul className="relative z-10 flex items-start justify-center gap-x-4 md:gap-x-10">
            {row.map((c) => {
              const p = productById(c.id);
              if (!p) return null;
              const vt = `cake-${c.id}`;
              const isOpen = open?.vt === vt;
              return (
                <li key={c.id} className="w-1/2 md:w-[22%]">
                  <button
                    onClick={() => withTransition(() => setOpen({ p, vt }))}
                    className="group relative flex w-full flex-col items-center text-left"
                    aria-label={`${p.name[locale]}, ${priceText(p, locale)}`}
                  >
                    <span aria-hidden className="absolute inset-x-[10%] -top-6 bottom-8 rounded-full bg-[radial-gradient(closest-side,var(--color-glow),transparent)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="relative block h-36 w-full md:h-52">
                      <Image
                        src={c.src} alt="" width={c.w} height={c.h} sizes="(min-width:768px) 260px, 45vw"
                        style={{ viewTransitionName: isOpen ? "none" : vt, height: `${(c.scale ?? 1) * 100}%` }}
                        className={`absolute bottom-0 left-1/2 w-auto max-w-[115%] -translate-x-1/2 cake-shadow transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] ${c.fade ? "edge-fade" : ""}`}
                      />
                    </span>
                    {/* paper price tag, hangs from the shelf edge */}
                    <span className="tag relative z-10 mt-6 block w-full max-w-[11rem] origin-top rounded-sm bg-cream px-3 pb-2.5 pt-3 text-center text-cocoa shadow-[0_8px_18px_-8px_var(--color-shadow)] transition-transform duration-500 group-hover:rotate-0">
                      <span className="block font-serif-d text-xl leading-tight">{p.name[locale]}</span>
                      <span className="mt-0.5 block font-script text-2xl leading-none text-coral">{priceText(p, locale)}</span>
                      {p.serves && <span className="mt-1 block text-xs text-cocoa/70">{p.serves[locale]}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {/* glass shelf */}
          <div aria-hidden className="shelf absolute inset-x-0 top-[11.5rem] h-3 md:top-[16.5rem]" />
        </div>
      ))}
      <div aria-hidden className="glass pointer-events-none absolute inset-0 z-20" />
      <p className="relative z-10 px-6 pb-8 pt-10 text-center text-sm text-white/70">{d.vit_hint}</p>
      {open && <ProductModal p={open.p} locale={locale} viewTransitionName={open.vt} onClose={() => withTransition(() => setOpen(null))} />}
    </div>
  );
}
