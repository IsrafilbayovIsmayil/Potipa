"use client";
import Image from "next/image";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import { productById } from "@/lib/products";
import { priceText } from "./ProductGrid";
import { CAKE_IMG } from "@/lib/cakes";

/** Real wedding cakes, photographed where they were served, plus the two set wedding offers. */
export default function WeddingGallery({ locale }: { locale: Locale }) {
  const d = t(locale);
  const offers = ["boda-50", "boda-100"].map((id) => productById(id)!).filter(Boolean);
  return (
    <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-12 md:items-start md:gap-6">
      <figure className="self-start overflow-hidden rounded-[28px] bg-stage md:col-span-7 md:row-span-2">
        <Image src={CAKE_IMG["real-boda-vintage"].src} alt={d.wg_alt1} width={1170} height={1170} sizes="(min-width:768px) 58vw, 100vw" className="h-auto w-full" />
      </figure>
      <figure className="overflow-hidden rounded-[28px] bg-stage md:col-span-5">
        <Image src={CAKE_IMG["boda-50"].src} alt={d.wg_alt2} width={CAKE_IMG["boda-50"].w} height={CAKE_IMG["boda-50"].h} sizes="(min-width:768px) 40vw, 100vw" className="mx-auto h-auto max-h-[520px] w-auto max-w-full" />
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
