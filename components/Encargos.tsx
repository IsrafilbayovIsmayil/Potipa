"use client";
import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { productById, type Product } from "@/lib/products";
import { ProductModal, priceText } from "./ProductGrid";
import { withTransition } from "./Vitrina";
import { CAKE_IMG, PRODUCT_CUT } from "@/lib/cakes";

/** Made-to-order cakes as polaroids pegged to a string, the way past orders hang in the shop. */
const IDS = ["tarta-decorada", "bomba", "tarta-personalizada", "tarta-imagen", "arco-iris", "tiramisu-mini"];
const TILT = [-4, 3, -2, 4, -3, 2];

export default function Encargos({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState<{ p: Product; vt: string } | null>(null);
  const items = IDS.map((id) => productById(id)).filter((p): p is Product => !!p);
  const rows = [items.slice(0, 3), items.slice(3)];
  return (
    <div className="relative">
      {rows.map((row, r) => (
        <div key={r} className="relative pb-6 pt-8">
          <span aria-hidden className="string absolute inset-x-[-1rem] top-8 h-px md:inset-x-[-3rem]" />
          <ul className="snap-row -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 pt-1 md:mx-0 md:justify-center md:gap-10 md:overflow-visible md:px-0">
            {row.map((p, k) => {
              const vt = `order-${p.id}`;
              const isOpen = open?.vt === vt;
              return (
                <li key={p.id} className="w-[68vw] max-w-[280px] shrink-0 snap-center md:w-[30%]">
                  <button
                    onClick={() => withTransition(() => setOpen({ p, vt }))}
                    style={{ ["--tilt" as string]: `${TILT[(r * 3 + k) % TILT.length]}deg` } as React.CSSProperties}
                    className="polaroid group relative block w-full origin-top bg-white p-3 pb-5 text-left text-cocoa"
                    aria-label={`${p.name[locale]}, ${priceText(p, locale)}`}
                  >
                    <span aria-hidden className="peg absolute -top-3 left-1/2 h-7 w-3 -translate-x-1/2 rounded-sm" />
                    <span className="relative block aspect-[59/50] overflow-hidden bg-blush">
                      {PRODUCT_CUT[p.id]
                        ? <Image src={CAKE_IMG[PRODUCT_CUT[p.id]].src} alt="" fill sizes="(min-width:768px) 300px, 68vw" style={{ viewTransitionName: isOpen ? "none" : vt }} className="object-contain p-4 drop-shadow-[0_12px_14px_var(--color-shadow)] transition-transform duration-700 group-hover:scale-[1.04]" />
                        : <Image src={p.image} alt="" fill sizes="(min-width:768px) 300px, 68vw" style={{ viewTransitionName: isOpen ? "none" : vt }} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
                    </span>
                    <span className="mt-3 block font-serif-d text-2xl leading-tight">{p.name[locale]}</span>
                    <span className="mt-1 flex items-baseline justify-between gap-2">
                      <span className="font-script text-2xl leading-none text-coral">{priceText(p, locale)}</span>
                      {p.serves && <span className="text-xs text-cocoa/70">{p.serves[locale]}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {open && <ProductModal p={open.p} locale={locale} viewTransitionName={open.vt} onClose={() => withTransition(() => setOpen(null))} />}
    </div>
  );
}
