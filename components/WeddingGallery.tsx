"use client";
import Image from "next/image";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import { productById } from "@/lib/products";
import { priceText } from "./ProductGrid";
import { CAKE_IMG } from "@/lib/cakes";
import LazyVideo from "./LazyVideo";

type D = ReturnType<typeof t>;
type Tile = { key: string; node: (d: D) => React.ReactNode };

const box = "overflow-hidden rounded-[24px] bg-blush";

/** Real PoTiPa wedding work only: two clips, photos from their own posts, and the fixed blue cake on its board. */
const TILES: Record<string, Tile> = {
  orchid: { key: "orchid", node: (d) => <figure className={box}><LazyVideo src="/video/orquidea.mp4" poster="/video/orquidea.jpg" label={d.wg_v1} className="aspect-[9/16] h-auto w-full object-cover" /></figure> },
  fair: { key: "fair", node: (d) => <figure className={box}><LazyVideo src="/video/feria.mp4" poster="/video/feria.jpg" label={d.wg_v2} className="aspect-[9/16] h-auto w-full object-cover" /></figure> },
  column: { key: "column", node: (d) => <figure className={box}><Image src="/img/real/boda-columna.jpg" alt={d.wg_a3} width={562} height={1436} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure> },
  palette: { key: "palette", node: (d) => <figure className={box}><Image src="/img/real/boda-paleta.jpg" alt={d.wg_a4} width={562} height={710} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure> },
  flower: { key: "flower", node: (d) => <figure className={box}><Image src="/img/real/boda-flor.jpg" alt={d.wg_a5} width={562} height={709} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure> },
  detail: { key: "detail", node: (d) => <figure className={box}><Image src="/img/real/boda-azul-detalle.jpg" alt={d.wg_a7} width={900} height={1200} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure> },
  vintage: { key: "vintage", node: (d) => <figure className={box}><Image src={CAKE_IMG["real-boda-vintage"].src} alt={d.wg_alt1} width={1170} height={1170} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure> },
  blue: {
    key: "blue",
    node: (d) => (
      <figure className={`${box} relative flex justify-center px-5 pb-8 pt-9 md:pb-12 md:pt-16`}>
        <span aria-hidden className="contact-shadow absolute bottom-5 left-1/2 h-4 w-2/3 -translate-x-1/2" />
        <Image src={CAKE_IMG.azul.src} alt={d.wg_a6} width={CAKE_IMG.azul.w} height={CAKE_IMG.azul.h} sizes="(min-width:768px) 28vw, 42vw" className="relative h-auto w-full" />
      </figure>
    ),
  },
};

// Column plans chosen so the stacks come out at similar heights.
const DESKTOP = [["orchid", "palette", "detail"], ["column", "vintage", "flower"], ["offers", "fair", "blue"]];
const MOBILE = [["orchid", "palette", "blue", "flower"], ["column", "fair", "detail", "vintage"]];

export default function WeddingGallery({ locale }: { locale: Locale }) {
  const d = t(locale);
  const offers = ["boda-50", "boda-100"].map((id) => productById(id)!).filter(Boolean);
  const Offers = (
    <div className="flex flex-col justify-center rounded-[24px] bg-white p-7 text-cocoa ring-1 ring-black/10 md:p-8">
      <p className="font-script text-3xl text-coral">{d.wg_kicker}</p>
      <ul className="mt-3 divide-y divide-black/10">
        {offers.map((p) => (
          <li key={p.id} className="flex items-baseline justify-between gap-4 py-4">
            <span>
              <span className="block font-serif-d text-2xl leading-tight">{p.name[locale]}</span>
              {p.serves && <span className="mt-1 block text-sm text-cocoa/75">{p.serves[locale]}</span>}
            </span>
            <span className="shrink-0 font-serif-d text-2xl text-coral">{priceText(p, locale)}</span>
          </li>
        ))}
      </ul>
      <Link href="#contacto" className="btn mt-6 self-start bg-coral px-7 text-white transition-colors hover:bg-coral-dark">{d.w_cta2}</Link>
    </div>
  );
  const render = (k: string) => (k === "offers" ? <div key="offers">{Offers}</div> : <div key={k}>{TILES[k].node(d)}</div>);

  return (
    <>
      <ul className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-center gap-x-5 gap-y-1.5 text-[15px] text-cocoa sm:flex-row md:text-base">
        {[d.wsv1, d.wsv2, d.wsv3].map((s, i) => (
          <li key={s} className="flex items-center gap-5">
            {i > 0 && <span aria-hidden className="hidden h-1.5 w-1.5 rounded-full bg-coral/70 sm:block" />}
            {s}
          </li>
        ))}
      </ul>


      {/* featured: one real wedding, the long monogram cake */}
      <div className="mt-12 md:mt-14">
        <p className="mb-5 text-center font-script text-3xl text-coral md:mb-7 md:text-4xl">{d.wg_story}</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          <figure className={`${box} col-span-2 md:col-span-1`}><Image src="/img/real/boda-mr-frente.webp" alt={d.wg_m2} width={800} height={800} sizes="(min-width:768px) 33vw, 100vw" className="h-auto w-full" /></figure>
          <figure className={box}><Image src="/img/real/boda-mr-monograma.webp" alt={d.wg_m3} width={800} height={800} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure>
          <figure className={box}><Image src="/img/real/boda-mr-lado.webp" alt={d.wg_m1} width={800} height={800} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></figure>
        </div>
      </div>

      {/* desktop: three stacks */}
      <div className="mt-12 hidden gap-5 md:mt-14 md:grid md:grid-cols-3">
        {DESKTOP.map((col, i) => <div key={i} className="flex flex-col gap-5">{col.map(render)}</div>)}
      </div>

      {/* mobile: two stacks, offers card full width underneath */}
      <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
        {MOBILE.map((col, i) => <div key={i} className="flex flex-col gap-3">{col.map(render)}</div>)}
      </div>
      <div className="mt-4 md:hidden">{Offers}</div>

      {/* how a wedding order works — wording from the shop's own post */}
      <div className="mt-20 md:mt-28">
        <h3 className="text-center font-serif-d text-4xl md:text-5xl">{d.wp_title}</h3>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-cocoa/75">{d.wp_lead}</p>
        <ol className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
          {([[d.wp1_t, d.wp1], [d.wp2_t, d.wp2], [d.wp3_t, d.wp3]] as const).map(([title, text], i) => (
            <li key={title} className="flex gap-4 md:flex-col md:gap-3">
              <span aria-hidden className="w-9 shrink-0 text-center font-serif-d text-5xl leading-none text-coral md:w-auto md:text-left md:text-6xl">{i + 1}</span>
              <span>
                <span className="block font-serif-d text-2xl">{title}</span>
                <span className="mt-1.5 block text-cocoa/75">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
