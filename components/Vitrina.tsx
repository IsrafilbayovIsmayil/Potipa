"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { t, type Locale } from "@/lib/i18n";
import { productById, type Product } from "@/lib/products";
import { CAKE_IMG } from "@/lib/cakes";
import { ProductModal, priceText } from "./ProductGrid";

/** House cakes in the shop's display case: whole cut-out cakes standing on glass shelves, a paper tag under each. */
export type VitrinaItem = { id: string; img: keyof typeof CAKE_IMG };
export const HOUSE: VitrinaItem[] = [
  { id: "red-velvet", img: "red-velvet" },
  { id: "medovik", img: "medovik" },
  { id: "ferrero", img: "ferrero" },
  { id: "pistacho-frambuesa", img: "pistacho" },
  { id: "tiramisu-grande", img: "tiramisu-grande" },
  { id: "carrot-cake", img: "carrot" },
  { id: "red-velvet-mini", img: "red-velvet-mini" },
];

/** The tall 2.5 kg line from the shop's posters: five layers, 15 people, 100 €. */
export const TALL: VitrinaItem[] = [
  { id: "sueno-frambuesa", img: "sueno-frambuesa" },
  { id: "delicia-pistacho", img: "pastel-pistacho" },
  { id: "magia-arandano", img: "magia-arandano" },
  { id: "paraiso-tropical", img: "paraiso-tropical" },
  { id: "pastel-ferrero", img: "pastel-ferrero" },
  { id: "besos-fresa-lima", img: "besos-fresa-lima" },
  { id: "gran-caramelo", img: "gran-caramelo" },
];

/** Opens/closes the detail sheet. Kept as a function so callers stay the same; the sheet animates itself in CSS. */
export function withTransition(update: () => void) {
  update();
}

export default function Vitrina({ locale, items = HOUSE, tall = false }: { locale: Locale; items?: VitrinaItem[]; tall?: boolean }) {
  const CAKES = items;
  const d = t(locale);
  const [open, setOpen] = useState<{ p: Product; vt: string } | null>(null);
  const [per, setPer] = useState(4);
  useEffect(() => { const f = () => setPer(window.innerWidth >= 768 ? 4 : 2); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const shelves = Array.from({ length: Math.ceil(CAKES.length / per) }, (_, k) => CAKES.slice(k * per, k * per + per));
  return (
    <div className="vitrina relative overflow-hidden rounded-[28px] bg-stage-2 text-cocoa ring-1 ring-black/5" onPointerMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    }}>
      <div aria-hidden className="vitrina-light pointer-events-none absolute inset-0" />
      {shelves.map((row, r) => (
        <div key={r} className="relative px-3 pt-10 md:px-10 md:pt-14">
          <ul className="relative z-10 flex items-start justify-center gap-x-3 md:gap-x-8">
            {row.map((c) => {
              const p = productById(c.id);
              if (!p) return null;
              const img = CAKE_IMG[c.img];
              const vt = `cake-${c.id}`;
              return (
                <li key={c.id} className="w-1/2 md:w-[23%]">
                  <button onClick={() => withTransition(() => setOpen({ p, vt }))} className="group relative flex w-full flex-col items-center text-left" aria-label={`${p.name[locale]}, ${priceText(p, locale)}`}>
                    <span aria-hidden className="absolute inset-x-[6%] -top-6 h-40 rounded-full bg-[radial-gradient(closest-side,var(--color-glow),transparent)] opacity-60 transition-opacity duration-500 group-hover:opacity-100 md:h-56" />
                    <span className={`relative flex w-full items-end justify-center ${tall ? "h-56 md:h-80" : "h-36 md:h-52"}`}>
                      <span aria-hidden className="contact-shadow absolute bottom-[-4px] left-1/2 h-4 w-3/4 -translate-x-1/2" />
                      <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(min-width:768px) 260px, 45vw"
                        className="relative h-auto max-h-full w-auto max-w-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]" />
                    </span>
                    <span className="tag relative z-10 mt-7 block w-full max-w-[11rem] origin-top rounded-sm bg-cream px-3 pb-2.5 pt-3 text-center text-cocoa shadow-[0_8px_18px_-8px_var(--color-shadow)] transition-transform duration-500">
                      <span className="block font-serif-d text-xl leading-tight">{p.name[locale]}</span>
                      <span className="mt-1 block text-[15px] font-semibold leading-none text-coral-dark">{priceText(p, locale)}</span>
                      {p.serves && <span className="mt-1 block text-xs text-cocoa/70">{p.serves[locale]}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-hidden className={`shelf absolute inset-x-0 h-3 ${tall ? "top-[16.5rem] md:top-[23.5rem]" : "top-[11.5rem] md:top-[16.5rem]"}`} />
        </div>
      ))}
      <p className="relative z-10 px-6 pb-8 pt-10 text-center text-sm text-cocoa/75">{d.vit_hint}</p>
      {open && <ProductModal p={open.p} locale={locale} onClose={() => withTransition(() => setOpen(null))} />}
    </div>
  );
}
