"use client";
import Image from "next/image";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import { productById } from "@/lib/products";
import { priceText } from "./ProductGrid";

/** Real wedding cakes, photographed where they were served, plus the two set wedding offers. */
export default function WeddingGallery({ locale }: { locale: Locale }) {
  const d = t(locale);
  const offers = ["boda-50", "boda-100"].map((id) => productById(id)!).filter(Boolean);
  return (
    <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-12 md:gap-6">
      <figure className="group relative aspect-[4/5] overflow-hidden rounded-[28px] md:col-span-7 md:row-span-2 md:aspect-auto">
        <Image src="/img/real/boda-pisos.jpg" alt={d.wg_alt1} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]" />
      </figure>
      <figure className="group relative aspect-square overflow-hidden rounded-[28px] md:col-span-5">
        <Image src="/img/real/boda-rosas.jpg" alt={d.wg_alt2} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover object-top transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]" />
      </figure>
      <div className="flex flex-col justify-center rounded-[28px] bg-stage p-7 text-white md:col-span-5 md:p-9">
        <p className="font-script text-3xl text-peach">{d.wg_kicker}</p>
        <ul className="mt-3 divide-y divide-white/15">
          {offers.map((p) => (
            <li key={p.id} className="flex items-baseline justify-between gap-4 py-4">
              <span>
                <span className="block font-serif-d text-2xl leading-tight md:text-3xl">{p.name[locale]}</span>
                {p.serves && <span className="mt-1 block text-sm text-white/70">{p.serves[locale]}</span>}
              </span>
              <span className="shrink-0 font-serif-d text-2xl text-sand">{priceText(p, locale)}</span>
            </li>
          ))}
        </ul>
        <Link href="#contacto" className="btn mt-6 self-start bg-white px-7 text-cocoa transition-colors hover:bg-peach">{d.w_cta2}</Link>
      </div>
    </div>
  );
}
