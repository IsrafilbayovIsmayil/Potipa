"use client";
import Image from "next/image";
import { useState } from "react";
import { flushSync } from "react-dom";
import { t, type Locale } from "@/lib/i18n";
import { productById, type Product } from "@/lib/products";
import { CAKE_IMG } from "@/lib/cakes";
import { ProductModal, priceText } from "./ProductGrid";

/** House cakes in the shop's display case: each cake whole, in its own photo, with a paper tag under it. */
const CAKES: { id: string; img: keyof typeof CAKE_IMG }[] = [
  { id: "red-velvet", img: "red-velvet" },
  { id: "medovik", img: "medovik" },
  { id: "ferrero", img: "ferrero" },
  { id: "pistacho-frambuesa", img: "pistacho" },
  { id: "tiramisu-grande", img: "tiramisu-grande" },
  { id: "carrot-cake", img: "carrot" },
  { id: "red-velvet-mini", img: "red-velvet-mini" },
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
  return (
    <div className="vitrina relative overflow-hidden rounded-[28px] bg-stage text-white ring-1 ring-white/10" onPointerMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    }}>
      <div aria-hidden className="vitrina-light pointer-events-none absolute inset-0" />
      <ul className="relative z-10 flex flex-wrap justify-center gap-x-3 gap-y-10 px-3 pt-8 md:gap-x-6 md:gap-y-14 md:px-8 md:pt-12">
        {CAKES.map((c) => {
          const p = productById(c.id);
          if (!p) return null;
          const img = CAKE_IMG[c.img];
          const vt = `cake-${c.id}`;
          const isOpen = open?.vt === vt;
          return (
            <li key={c.id} className="w-[calc(50%-0.375rem)] md:w-[calc(25%-1.125rem)]">
              <button
                onClick={() => withTransition(() => setOpen({ p, vt }))}
                className="group relative flex w-full flex-col items-center text-left"
                aria-label={`${p.name[locale]}, ${priceText(p, locale)}`}
              >
                <span aria-hidden className="absolute inset-x-[8%] -top-4 h-3/4 rounded-full bg-[radial-gradient(closest-side,var(--color-glow),transparent)] opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                <Image
                  src={img.src} alt="" width={img.w} height={img.h} sizes="(min-width:768px) 280px, 46vw"
                  style={{ viewTransitionName: isOpen ? "none" : vt }}
                  className="feather relative h-auto w-full transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                />
                <span className="tag relative z-10 -mt-3 block w-full max-w-[11rem] origin-top rounded-sm bg-cream px-3 pb-2.5 pt-3 text-center text-cocoa shadow-[0_8px_18px_-8px_var(--color-shadow)] transition-transform duration-500">
                  <span className="block font-serif-d text-xl leading-tight">{p.name[locale]}</span>
                  <span className="mt-0.5 block font-script text-2xl leading-none text-coral">{priceText(p, locale)}</span>
                  {p.serves && <span className="mt-1 block text-xs text-cocoa/70">{p.serves[locale]}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="glass pointer-events-none absolute inset-0 z-20" />
      <p className="relative z-10 px-6 pb-8 pt-10 text-center text-sm text-white/70">{d.vit_hint}</p>
      {open && <ProductModal p={open.p} locale={locale} viewTransitionName={open.vt} onClose={() => withTransition(() => setOpen(null))} />}
    </div>
  );
}
