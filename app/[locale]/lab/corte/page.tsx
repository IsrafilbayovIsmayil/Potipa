import "@fontsource/dm-serif-display/400.css";
import "@fontsource-variable/manrope";
import type { Metadata } from "next";
import Image from "next/image";
import { CAKE_IMG } from "@/lib/cakes";
import { HIDE_SITE_CHROME, HOURS, HOUSE, TALL, WEDDING, layerColour, layersOf } from "@/lib/lab";
import { SHOP } from "@/lib/shop";
import CorteHero from "./CorteHero";

export const metadata: Metadata = { title: "Maqueta · Corte | PoTiPa", robots: { index: false, follow: false } };

/* World: the cross-section. The page reads like the shop's own recipe posters turned into a cut:
   whole cake beside its slice, every layer named. Layer colours are the palette; salmon only acts. */

const WA = `https://wa.me/${SHOP.whatsapp}?text=`;

export default function Corte() {
  const cakes = TALL.map((c) => ({
    id: c.p.id, name: c.p.name.es, price: c.price, serves: c.p.serves?.es ?? "", img: c.img,
    layers: layersOf(c.p).map((n) => ({ name: n, colour: layerColour(n) })),
  }));
  return (
    <div className="corte min-h-screen bg-white font-[Manrope_Variable] text-[#2b1f1c]">
      <style>{`${HIDE_SITE_CHROME}
        .corte h1,.corte h2,.corte h3{font-family:"DM Serif Display",serif;font-weight:400;letter-spacing:-.015em;text-wrap:balance}
        .corte ::selection{background:#f3c9c5}
        .corte{caret-color:#b4302d;accent-color:#b4302d}
        .corte :focus-visible{outline:2px solid #b4302d;outline-offset:3px}
        .corte-in{animation:corteIn .5s cubic-bezier(.2,.7,.2,1) both}
        @keyframes corteIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion:reduce){.corte-in{animation:none}}`}</style>

      <header className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-4">
        <Image src="/img/logo.png" alt="PoTiPa" width={40} height={40} className="rounded-full" />
        <span className="text-[15px] font-semibold">PoTiPa</span>
        <nav className="ml-auto hidden gap-7 text-[15px] md:flex">
          <a href="#casa" className="hover:underline hover:underline-offset-4">Tartas de la casa</a>
          <a href="#bodas" className="hover:underline hover:underline-offset-4">Bodas</a>
          <a href="#tienda" className="hover:underline hover:underline-offset-4">La tienda</a>
        </nav>
        <a href={`${WA}${encodeURIComponent("Hola, me gustaría encargar una tarta.")}`} className="ml-auto inline-flex h-11 items-center rounded-full bg-[#b4302d] px-5 text-[15px] font-semibold text-white md:ml-0">WhatsApp</a>
      </header>

      <main id="main">
        <CorteHero cakes={cakes} wa={WA} />

        {/* house cakes as a recipe list: name, what is in it, who it feeds, price */}
        <section id="casa" className="border-t border-[#2b1f1c]/10 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-4xl md:text-6xl">Tartas de la casa</h2>
            <ul className="mt-10 divide-y divide-[#2b1f1c]/10 border-y border-[#2b1f1c]/10">
              {HOUSE.map((c) => (
                <li key={c.p.id}>
                  <a href={`${WA}${encodeURIComponent(`Hola, me gustaría encargar la tarta «${c.p.name.es}».`)}`} className="group grid grid-cols-[72px_1fr_auto] items-center gap-4 py-4 md:grid-cols-[96px_1.2fr_1.6fr_auto] md:gap-8">
                    <Image src={c.img.src} alt="" width={c.img.w} height={c.img.h} sizes="96px" className="h-auto w-full transition-transform duration-500 group-hover:-translate-y-1" />
                    <span className="font-[DM_Serif_Display] text-2xl leading-tight md:text-3xl">{c.p.name.es}</span>
                    <span className="col-span-2 col-start-2 row-start-2 text-[15px] text-[#4d3f3b] md:col-span-1 md:col-start-3 md:row-start-1">{c.p.desc.es} <span className="whitespace-nowrap">{c.p.serves?.es}</span></span>
                    <span className="text-right text-lg font-bold text-[#b4302d]">{c.price}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="bodas" className="bg-[#fbf4f1] py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="text-4xl md:text-6xl">Tartas de boda</h2>
              <p className="mt-4 max-w-[46ch] text-lg text-[#4d3f3b]">Diseñamos la tarta con vosotros, os invitamos a probar los rellenos y nos ocupamos de la entrega. También mesas dulces y catering salado y dulce.</p>
              <dl className="mt-8 grid grid-cols-2 gap-6">
                {WEDDING.map((c) => (
                  <div key={c.p.id}><dt className="text-[15px] text-[#4d3f3b]">{c.p.name.es}</dt><dd className="mt-1 font-[DM_Serif_Display] text-3xl">desde {c.price}</dd><dd className="text-sm text-[#4d3f3b]">{c.p.serves?.es}</dd></div>
                ))}
              </dl>
              <a href={`${WA}${encodeURIComponent("Hola, nos casamos y queremos pedir presupuesto para la tarta de boda.")}`} className="mt-8 inline-flex h-12 items-center rounded-full bg-[#b4302d] px-6 font-semibold text-white transition-colors hover:bg-[#2b1f1c]">Pedir presupuesto</a>
            </div>
            <figure className="mx-auto w-full max-w-[360px]">
              <Image src={CAKE_IMG["boda-blanca"].src} alt="Tarta de boda de tres pisos con rosas blancas" width={CAKE_IMG["boda-blanca"].w} height={CAKE_IMG["boda-blanca"].h} sizes="360px" className="h-auto w-full" />
            </figure>
          </div>
        </section>
      </main>

      <footer id="tienda" className="bg-[#2b1f1c] text-[#f6eeea]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div><p className="font-[DM_Serif_Display] text-3xl">PoTiPa</p><p className="mt-3 text-[15px] leading-relaxed text-[#f6eeea]/85">{SHOP.address}</p></div>
          <dl className="text-[15px]">{HOURS.map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-b border-white/15 py-2 last:border-0"><dt>{a}</dt><dd className="tabular-nums">{b}</dd></div>)}</dl>
          <div className="flex flex-col items-start gap-3 text-[15px]">
            <a href={`${WA}${encodeURIComponent("Hola, me gustaría encargar una tarta.")}`} className="inline-flex h-12 items-center rounded-full bg-[#b4302d] px-6 font-semibold text-white">Escríbenos por WhatsApp</a>
            <a href={SHOP.instagram} className="underline underline-offset-4">Instagram @potipa.blanes</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
