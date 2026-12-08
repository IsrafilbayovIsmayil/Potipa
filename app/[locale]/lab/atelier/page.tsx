import "@fontsource-variable/inter-tight";
import type { Metadata } from "next";
import Image from "next/image";
import { CAKE_IMG } from "@/lib/cakes";
import { HIDE_SITE_CHROME, HOURS } from "@/lib/lab";
import { SHOP } from "@/lib/shop";
import Quote from "./Quote";

export const metadata: Metadata = { title: "Maqueta · Atelier | PoTiPa", robots: { index: false, follow: false } };

/* Direction: a fashion-house collection page for wedding cakes. White, a lot of air, one sans in
   light weights, the salmon of the logo used once as a full-bleed plate. Weddings and made-to-order
   cakes lead; the everyday cakes are one line at the end. Cakes stand whole on one floor line. */

const WA = `https://wa.me/${SHOP.whatsapp}?text=`;
const wa = (t: string) => `${WA}${encodeURIComponent(t)}`;
const INK = "#1c1414";

const COLLECTION = [
  { k: "boda-blanca", title: "Rosas blancas y olivo", spec: "Tres pisos", from: "580 €" },
  { k: "boda-100", title: "Vintage, rosas de azúcar", spec: "Tres pisos · unas 100 personas", from: "580 €" },
  { k: "azul", title: "Azul y oro", spec: "Dos pisos", from: "325 €" },
  { k: "boda-50", title: "Flores frescas", spec: "Dos pisos · unas 50 personas", from: "325 €" },
] as const;

const CUSTOM = ["olivia", "tarta-birthday"] as const;

function Cake({ k, sizes, className = "", priority = false }: { k: keyof typeof CAKE_IMG; sizes: string; className?: string; priority?: boolean }) {
  const c = CAKE_IMG[k];
  return <Image src={c.src} alt="" width={c.w} height={c.h} sizes={sizes} priority={priority} className={`h-auto max-h-full w-auto max-w-full ${className}`} />;
}

export default function Atelier() {
  return (
    <div className="atelier min-h-screen bg-white font-[Inter_Tight_Variable]" style={{ color: INK }}>
      <style>{`${HIDE_SITE_CHROME}
        .atelier h1,.atelier h2,.atelier h3{font-weight:300;letter-spacing:-.035em;line-height:.95;text-wrap:balance}
        .atelier ::selection{background:#f6cfcc}
        .atelier{caret-color:#e85353;accent-color:#e85353}
        .atelier :focus-visible{outline:2px solid ${INK};outline-offset:3px}
        .atelier .nav a{font-size:12px;letter-spacing:.14em;text-transform:uppercase}
        .atelier .af-floor{background:linear-gradient(${INK}26,${INK}26) bottom/100% 1px no-repeat}
        .atelier .rise{animation:rise 1.1s cubic-bezier(.16,1,.3,1) both}
        @keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion:reduce){.atelier .rise{animation:none}}`}</style>

      <header className="mx-auto flex max-w-[1400px] items-center gap-6 px-5 py-5 md:px-10">
        <Image src="/img/logo.png" alt="PoTiPa" width={44} height={44} className="rounded-full" />
        <nav className="nav ml-auto hidden gap-8 md:flex">
          <a href="#coleccion" className="hover:underline hover:underline-offset-4">Bodas</a>
          <a href="#medida" className="hover:underline hover:underline-offset-4">A medida</a>
          <a href="/es/tartas" className="hover:underline hover:underline-offset-4">La carta</a>
          <a href="#contacto" className="hover:underline hover:underline-offset-4">Contacto</a>
        </nav>
        <a href={wa("Hola, me gustaría pedir información.")} className="ml-auto flex h-10 items-center bg-[#c8473f] px-4 text-[13px] font-semibold uppercase tracking-[.08em] text-white transition-colors hover:bg-[#1c1414] md:ml-0">WhatsApp</a>
      </header>

      <main id="main">
        {/* first viewport: the wedding cake, the offer, the quote in working form */}
        <section className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-16 pt-6 md:grid-cols-[1fr_1.1fr_0.9fr] md:items-end md:gap-12 md:px-10 md:pb-24 md:pt-10">
          <div className="md:self-start md:pt-10">
            <h1 className="text-[3.4rem] md:text-[6rem]">Tartas de boda</h1>
            <p className="mt-6 max-w-[30ch] text-lg leading-relaxed text-[#5c4f4b]">Diseñadas con vosotros y hechas a mano en nuestro obrador de Blanes.</p>
          </div>
          <figure className="af-floor rise relative flex h-[46svh] max-h-[680px] min-h-[340px] md:h-[62svh] md:min-h-[420px] items-end justify-center pb-px">
            <Cake k="boda-blanca" sizes="(min-width:768px) 420px, 70vw" priority />
          </figure>
          <div className="md:pb-2"><Quote wa={WA} /></div>
        </section>

        {/* the collection: whole cakes on one floor line, like pieces on a runway */}
        <section id="coleccion" className="border-t border-[#1c1414]/10 py-20 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[2.6rem] md:text-[4.5rem]">La colección</h2>
              <p className="max-w-[38ch] text-[#5c4f4b]">Cada tarta se diseña para una boda. Estas son algunas de las que hemos hecho.</p>
            </div>
            <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-4 md:gap-x-10">
              {COLLECTION.map((c) => (
                <li key={c.k}>
                  <div className="af-floor flex h-[260px] items-end justify-center md:h-[380px]"><Cake k={c.k} sizes="(min-width:768px) 22vw, 44vw" /></div>
                  <h3 className="mt-5 text-xl md:text-2xl">{c.title}</h3>
                  <p className="mt-1 text-[14px] text-[#5c4f4b]">{c.spec}</p>
                  <p className="mt-1 text-[14px]">desde <span className="font-semibold text-[#b4302d]">{c.from}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* details, editorial */}
        <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-20 md:grid-cols-[1.25fr_1fr] md:gap-16 md:px-10 md:pb-28">
          <div className="grid grid-cols-[1.4fr_1fr] items-end gap-4">
            <Image src="/img/real/boda-pisos.jpg" alt="Detalle de rosas blancas y olivo sobre crema texturizada" width={1170} height={1170} sizes="(min-width:768px) 40vw, 60vw" className="h-auto w-full" />
            <Image src="/img/real/boda-rosas.jpg" alt="Rosas blancas y paniculata en el piso superior" width={1170} height={1170} sizes="(min-width:768px) 24vw, 38vw" className="h-auto w-full" />
          </div>
          <div>
            <h2 className="text-[2.4rem] md:text-[3.8rem]">Emociones, recuerdos y la alegría de vuestros invitados</h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[#5c4f4b]">La tarta de boda no es solo un postre. Es un momento de la celebración que se queda en la memoria, y en las fotos.</p>
          </div>
        </section>

        {/* the one salmon plate: how it works, in the shop's own words */}
        <section className="bg-[#e85353]">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:gap-16 md:px-10 md:py-28">
            <div>
              <h2 className="text-[2.6rem] text-white md:text-[4.5rem]">Del primer mensaje a la mesa</h2>
              <ol className="mt-12 space-y-8">
                {[["Contadnos", "Cuántos invitados habrá y vuestras ideas más atrevidas para el diseño."], ["Diseño y degustación", "Creamos el diseño de vuestra tarta y os invitamos a probar los rellenos."], ["Entrega", "Nos ocupamos de todos los detalles de la entrega. Vosotros solo disfrutad del momento."]].map(([t, d]) => (
                  <li key={t} className="grid gap-1 border-t border-white/40 pt-5 md:grid-cols-[14rem_1fr] md:gap-8">
                    <p className="text-xl font-medium text-white">{t}</p>
                    <p className="text-[17px] leading-relaxed text-[#2a0d0b]">{d}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-10 text-[17px] text-[#2a0d0b]">También mesas dulces y catering salado y dulce.</p>
              <a href={wa("Hola, nos casamos y queremos pedir presupuesto para la tarta de boda.")} className="mt-8 inline-flex h-14 items-center bg-white px-8 text-[15px] font-semibold text-[#1c1414] transition-colors hover:bg-[#1c1414] hover:text-white">Pedir presupuesto</a>
            </div>
            <video src="/video/orquidea.mp4" poster="/video/orquidea.jpg" muted loop playsInline autoPlay preload="none" aria-label="Tarta de boda de cuatro pisos con orquídeas" className="mx-auto aspect-[9/16] w-full max-w-[360px] object-cover" />
          </div>
        </section>

        {/* long banquet cakes, real photos */}
        <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <h2 className="text-[2.4rem] md:text-[3.8rem]">También para la mesa del banquete</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <figure><Image src="/img/real/boda-mr-frente.webp" alt="Tarta alargada con monograma, anturios, rosas, higos y lima" width={800} height={800} sizes="(min-width:768px) 45vw, 100vw" className="h-auto w-full" /><figcaption className="mt-3 text-[14px] text-[#5c4f4b]">Monograma de los novios, flores frescas, higos y lima</figcaption></figure>
            <figure><Image src="/img/real/boda-vintage.jpg" alt="Tarta alargada vintage con velas en la mesa del banquete" width={1170} height={1170} sizes="(min-width:768px) 45vw, 100vw" className="h-auto w-full" /><figcaption className="mt-3 text-[14px] text-[#5c4f4b]">Vintage, con velas, en la mesa del banquete</figcaption></figure>
          </div>
        </section>

        {/* made to order */}
        <section id="medida" className="border-t border-[#1c1414]/10 py-20 md:py-28">
          <div className="mx-auto grid max-w-[1400px] items-end gap-12 px-5 md:grid-cols-[0.9fr_1.4fr] md:px-10">
            <div>
              <h2 className="text-[2.6rem] md:text-[4.5rem]">Tartas a medida</h2>
              <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-[#5c4f4b]">Cumpleaños, bautizos, aniversarios. Tu idea, tus colores, tu texto. Desde <span className="font-semibold text-[#b4302d]">80 €</span>.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/es/tartas/crear" className="inline-flex h-12 items-center bg-[#1c1414] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#c8473f]">Diseña la tuya</a>
                <a href={wa("Hola, quiero una tarta a medida.")} className="inline-flex h-12 items-center border border-[#1c1414]/30 px-6 text-[15px] font-semibold transition-colors hover:border-[#1c1414]">Escríbenos</a>
              </div>
            </div>
            <ul className="af-floor grid grid-cols-2 items-end gap-6 md:gap-12">
              {CUSTOM.map((k) => <li key={k} className="flex h-[190px] items-end justify-center md:h-[300px]"><Cake k={k} sizes="(min-width:768px) 16vw, 30vw" /></li>)}
            </ul>
          </div>
        </section>

        {/* everything else, one line */}
        <section className="border-t border-[#1c1414]/10">
          <a href="/es/tartas" className="group mx-auto flex max-w-[1400px] items-baseline justify-between gap-6 px-5 py-10 md:px-10">
            <span className="text-2xl font-light tracking-[-.02em] md:text-3xl">Tartas de cada día, en la tienda</span>
            <span className="shrink-0 text-[15px] text-[#5c4f4b] group-hover:underline group-hover:underline-offset-4">Ver la carta · desde 25 €</span>
          </a>
        </section>
      </main>

      <footer id="contacto" className="bg-[#1c1414] text-[#f4ecea]">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr_1fr] md:px-10">
          <div>
            <Image src="/img/logo.png" alt="PoTiPa" width={56} height={56} className="rounded-full" />
            <p className="mt-5 text-[15px] leading-relaxed text-[#f4ecea]/85">Pastelería &amp; Dolcería<br />{SHOP.address}</p>
          </div>
          <dl className="text-[15px]">{HOURS.map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-b border-white/15 py-2 last:border-0"><dt>{a}</dt><dd className="tabular-nums">{b}</dd></div>)}</dl>
          <div className="flex flex-col items-start gap-3 text-[15px]">
            <a href={wa("Hola, me gustaría pedir información.")} className="inline-flex h-12 items-center bg-[#c8473f] px-6 font-semibold text-white">WhatsApp {SHOP.phone}</a>
            <a href={SHOP.instagram} className="underline underline-offset-4">Instagram @potipa.blanes</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
