import Image from "next/image";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import { PRODUCTS, eur } from "@/lib/products";
import { CAKE_IMG } from "@/lib/cakes";

/** Straight under the hero: the three ways to buy, each with a real starting price taken from the product list. */
export default function CategoryStrip({ locale }: { locale: Locale }) {
  const d = t(locale);
  const min = (f: (p: (typeof PRODUCTS)[number]) => boolean) =>
    Math.min(...PRODUCTS.filter((p) => f(p) && p.priceCents != null).map((p) => p.priceCents as number));
  const cats = [
    { title: d.col3, sub: d.col3s, price: min((p) => p.category === "tartas" && p.kind === "fixed"), img: CAKE_IMG["red-velvet"], href: "#tartas" },
    { title: d.col2, sub: d.col2s, price: min((p) => ["bomba", "tarta-imagen", "tarta-decorada", "tarta-personalizada"].includes(p.id)), img: CAKE_IMG["tarta-birthday"], href: `/${locale}/tartas#celebrar` },
    { title: d.col1, sub: d.col1s, price: min((p) => p.category === "bodas"), img: CAKE_IMG["boda-100"], href: "#bodas" },
  ];
  return (
    <section aria-label={d.nav_cakes} className="border-y border-black/10 bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-black/10">
        {cats.map((c) => (
          <li key={c.title}>
            <Link href={c.href} className="group flex h-full flex-col items-center gap-2 px-2 py-5 text-center md:flex-row md:gap-5 md:px-6 md:py-6 md:text-left">
              <span className="relative flex h-16 w-16 shrink-0 items-end justify-center md:h-24 md:w-24">
                <Image src={c.img.src} alt="" width={c.img.w} height={c.img.h} sizes="96px" className="h-auto max-h-full w-auto max-w-full transition-transform duration-300 group-hover:-translate-y-1" />
              </span>
              <span className="min-w-0">
                <span className="u-line block font-serif-d text-lg leading-tight md:inline md:text-2xl">{c.title}</span>
                <span className="mt-0.5 hidden text-sm text-cocoa/70 md:block">{c.sub}</span>
                <span className="mt-1 block text-sm font-semibold text-coral md:text-base">{d.from} {eur(c.price, locale)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
