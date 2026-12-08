import "@fontsource/ibm-plex-sans-condensed/400.css";
import "@fontsource/ibm-plex-sans-condensed/600.css";
import "@fontsource/caveat/500.css";
import type { Metadata } from "next";
import Image from "next/image";
import { HIDE_SITE_CHROME, HOURS, HOUSE, TALL } from "@/lib/lab";
import { SHOP } from "@/lib/shop";
import Slip from "./Slip";

export const metadata: Metadata = { title: "Maqueta · Libreta de encargos | PoTiPa", robots: { index: false, follow: false } };

/* World: the order pad on the counter. Printed form in a condensed sans, what the customer
   writes in a hand, ruled blue lines, the salmon margin. The first viewport is the order itself. */

const WA = `https://wa.me/${SHOP.whatsapp}?text=`;

export default function Encargo() {
  const cakes = [
    ...TALL.map((c) => ({ id: c.p.id, name: c.p.name.es, price: c.price, serves: c.p.serves?.es ?? "", img: c.img, group: "Tartas altas · 2,5 kg" })),
    ...HOUSE.map((c) => ({ id: c.p.id, name: c.p.name.es, price: c.price, serves: c.p.serves?.es ?? "", img: c.img, group: "Tartas de la casa" })),
  ];
  return (
    <div className="encargo min-h-screen bg-[#eef2f7] font-[IBM_Plex_Sans_Condensed] text-[#1f2a3d]">
      <style>{`${HIDE_SITE_CHROME}
        .encargo .hand{font-family:Caveat,cursive;font-weight:500;color:#1d3a8a}
        .encargo ::selection{background:#f3c9c5}
        .encargo{caret-color:#1d3a8a;accent-color:#b4302d}
        .encargo :focus-visible{outline:2px solid #b4302d;outline-offset:3px}
        .encargo input::-webkit-calendar-picker-indicator{opacity:.6}
        .slip-in{animation:slipIn .45s cubic-bezier(.2,.7,.2,1) both}
        @keyframes slipIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion:reduce){.slip-in{animation:none}}`}</style>
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 md:px-5">
        <Image src="/img/logo.png" alt="PoTiPa" width={40} height={40} className="rounded-full" />
        <p className="text-[15px] leading-tight"><span className="font-semibold">PoTiPa</span><br /><span className="text-[#41506a]">Rambla de Joaquim Ruyra 3, Blanes</span></p>
        <a href={SHOP.instagram} className="ml-auto text-[15px] underline underline-offset-4">Instagram</a>
      </header>
      <main id="main">
        <Slip cakes={cakes} wa={WA} />
        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:px-5 md:py-20">
          <div>
            <h2 className="text-3xl font-semibold uppercase tracking-[.02em] md:text-4xl">¿Boda o tarta a tu medida?</h2>
            <p className="mt-3 max-w-[48ch] text-lg text-[#41506a]">Tartas de boda desde 325 €, mesas dulces, catering salado y dulce y cualquier diseño que imagines. Cuéntanoslo por WhatsApp o pásate por la tienda.</p>
            <a href={`${WA}${encodeURIComponent("Hola, quiero pedir presupuesto para una tarta a medida.")}`} className="mt-6 inline-flex h-12 items-center rounded-full border-2 border-[#1f2a3d] px-6 font-semibold transition-colors hover:bg-[#1f2a3d] hover:text-white">Pedir presupuesto</a>
          </div>
          <dl className="self-end text-[16px]">
            {HOURS.map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-b border-dashed border-[#41506a]/40 py-2"><dt>{a}</dt><dd className="tabular-nums">{b}</dd></div>)}
            <div className="flex justify-between gap-4 py-2"><dt>Teléfono</dt><dd><a href={`tel:${SHOP.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{SHOP.phone}</a></dd></div>
          </dl>
        </section>
      </main>
    </div>
  );
}
