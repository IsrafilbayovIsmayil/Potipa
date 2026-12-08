import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/500-italic.css";
import "@fontsource-variable/manrope";
import type { Metadata } from "next";
import Image from "next/image";
import { CAKE_IMG } from "@/lib/cakes";
import { HIDE_SITE_CHROME, HOURS, HOUSE, TALL, WEDDING } from "@/lib/lab";
import { SHOP } from "@/lib/shop";
import { waLink } from "@/lib/wa";

export const metadata: Metadata = { title: "Maqueta · Blonda | PoTiPa", robots: { index: false, follow: false } };

/* World: the white paper doily and the PoTiPa cake board every cake is photographed on.
   Lace is the ground and the edges; salmon is the thread; cakes stand on doilies, whole. */

const INK = "#2a1d1a";
const THREAD = "#e85353";
const DEEP = "#b4302d"; // salmon deep enough for text on white

/** A paper doily seen in perspective, drawn as lace: scalloped rim, a ring of punched holes, petal tracery. */
function Doily({ className = "", rim = 24, flat = false }: { className?: string; rim?: number; flat?: boolean }) {
  const R = 100, holes = rim * 2;
  const scallops = Array.from({ length: rim }, (_, i) => {
    const a0 = (i / rim) * Math.PI * 2, a1 = ((i + 1) / rim) * Math.PI * 2, am = (a0 + a1) / 2;
    const p = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
    return `${i ? "" : `M${p(a0, R - 6)}`} Q${p(am, R + 6)} ${p(a1, R - 6)}`;
  }).join(" ");
  return (
    <svg viewBox="-110 -110 220 220" preserveAspectRatio={flat ? "none" : undefined} className={className} aria-hidden>
      <path d={scallops + "Z"} fill="#fff" stroke={THREAD} strokeOpacity=".55" strokeWidth="1.1" />
      {Array.from({ length: holes }, (_, i) => {
        const a = (i / holes) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 86} cy={Math.sin(a) * 86} r="2.6" fill="none" stroke={THREAD} strokeOpacity=".5" strokeWidth=".9" />;
      })}
      {Array.from({ length: rim }, (_, i) => (
        <path key={i} d="M0 -48 C9 -60 9 -74 0 -80 C-9 -74 -9 -60 0 -48Z" fill="none" stroke={THREAD} strokeOpacity=".35" strokeWidth=".9" transform={`rotate(${(i / rim) * 360})`} />
      ))}
      <circle r="44" fill="none" stroke={THREAD} strokeOpacity=".3" strokeWidth=".9" />
    </svg>
  );
}

/** The doily's scalloped edge, used where one section hands over to the next. */
function LaceEdge({ flip = false, tone = "#fff" }: { flip?: boolean; tone?: string }) {
  return (
    <div aria-hidden className={`relative h-6 w-full ${flip ? "rotate-180" : ""}`}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 400 24">
        <defs>
          <pattern id={`lace-${flip ? "b" : "t"}`} width="20" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 0 H20 V8 Q10 26 0 8Z" fill={tone} stroke={THREAD} strokeOpacity=".5" strokeWidth=".8" />
            <circle cx="10" cy="11" r="2.2" fill="none" stroke={THREAD} strokeOpacity=".45" strokeWidth=".8" />
          </pattern>
        </defs>
        <rect width="400" height="24" fill={`url(#lace-${flip ? "b" : "t"})`} />
      </svg>
    </div>
  );
}

/** A cake standing whole on its doily. */
function OnDoily({ img, alt, size, priority = false, box }: { img: { src: string; w: number; h: number }; alt: string; size: string; priority?: boolean; box?: string }) {
  return (
    <div className="relative mx-auto flex w-full flex-col items-center">
      <div className={box ? `flex w-full items-end justify-center ${box}` : "contents"}>
        <Image src={img.src} alt={alt} width={img.w} height={img.h} sizes={size} priority={priority} className={`relative z-10 ${box ? "h-auto max-h-full w-auto max-w-[78%]" : "h-auto w-[78%]"}`} />
      </div>
      <Doily flat className="-mt-[14%] aspect-[220/62] h-auto w-full" />
    </div>
  );
}

/** A round lace price sticker, like the one on a cake box. */
function Sticker({ price, note }: { price: string; note: string }) {
  return (
    <span className="relative inline-grid h-[5.5rem] w-[5.5rem] shrink-0 place-items-center text-center">
      <Doily className="absolute inset-0 h-full w-full" rim={18} />
      <span className="relative leading-tight">
        <span className="block font-[Bodoni_Moda] text-xl" style={{ color: DEEP }}>{price}</span>
        <span className="block text-[11px]" style={{ color: INK }}>{note}</span>
      </span>
    </span>
  );
}

const WA = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" /></svg>
);

export default function Blonda() {
  const hero = TALL[0];
  const cakeMsg = (name: string) => waLink(`Hola, me gustaría encargar la tarta «${name}».`);
  return (
    <div className="blonda min-h-screen bg-[#fffdfb] font-[Manrope_Variable]" style={{ color: INK }}>
      <style>{`${HIDE_SITE_CHROME}
        .blonda ::selection{background:rgb(232 83 83 / .2)}
        .blonda{caret-color:${THREAD};accent-color:${THREAD}}
        .blonda :focus-visible{outline:2px solid ${DEEP};outline-offset:3px}
        .blonda h1,.blonda h2,.blonda h3{font-family:"Bodoni Moda",serif;font-weight:500;letter-spacing:-.02em;text-wrap:balance}
        .blonda .btn-thread{transition:background-color .2s, color .2s}
        .blonda .cake-tap{transition:transform .5s cubic-bezier(.2,.7,.2,1)}
        .blonda .cake-tap:hover{transform:translateY(-4px)}
        @media (prefers-reduced-motion:reduce){.blonda .cake-tap:hover{transform:none}}`}</style>

      {/* header */}
      <header className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-4">
        <Image src="/img/logo.png" alt="PoTiPa" width={40} height={40} className="rounded-full" />
        <nav className="ml-auto hidden gap-7 text-[15px] md:flex">
          <a href="#carta" className="hover:underline hover:underline-offset-4">La carta</a>
          <a href="#bodas" className="hover:underline hover:underline-offset-4">Bodas</a>
          <a href="#tienda" className="hover:underline hover:underline-offset-4">La tienda</a>
        </nav>
        <a href={waLink("Hola, me gustaría encargar una tarta.")} className="btn-thread ml-auto inline-flex h-11 items-center gap-2 rounded-full px-4 text-[15px] font-semibold text-white md:ml-0" style={{ background: DEEP }}>
          <WA /><span className="hidden min-[400px]:inline">WhatsApp</span>
        </a>
      </header>

      {/* first viewport: the signature cake on its doily, the offer, the action */}
      <main id="main">
        <section className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-10 pt-4 md:grid-cols-[1fr_1.05fr] md:gap-10 md:pb-16 md:pt-8">
          <div className="order-2 md:order-1">
            <h1 className="text-[2.3rem] leading-[1.02] md:text-[5rem]">Tartas hechas a mano, capa a capa, en Blanes</h1>
            <p className="mt-4 max-w-[34ch] text-[17px] md:mt-5 md:text-lg leading-relaxed text-[#4a3a36]">
              Cinco capas, fruta de verdad y el diseño que imagines. Dinos qué tarta quieres y para qué día.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
              <a href={cakeMsg(hero.p.name.es)} className="btn-thread inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-white" style={{ background: DEEP }}><WA />Pedir por WhatsApp</a>
              <a href="#carta" className="inline-flex h-12 items-center rounded-full border px-6 font-semibold transition-colors hover:bg-[#fbe9e7]" style={{ borderColor: "rgb(42 29 26 / .25)" }}>Ver la carta</a>
            </div>
            <p className="mt-6 text-sm text-[#5b4a45]">También por Instagram <a className="underline underline-offset-4" href={SHOP.instagram}>@potipa.blanes</a> o en la tienda, Rambla de Joaquim Ruyra 3.</p>
          </div>
          <figure className="relative order-1 mx-auto w-full max-w-[240px] md:order-2 md:max-w-[460px]">
            <OnDoily img={hero.img} alt={hero.p.name.es} size="(min-width:768px) 460px, 90vw" priority />
            <figcaption className="absolute -right-14 top-[6%] flex scale-90 items-center gap-3 md:-right-4 md:scale-100">
              <Sticker price={hero.price} note="15 personas" />
            </figcaption>
            <p className="mt-1 text-center font-[Bodoni_Moda] text-lg italic md:text-xl">{hero.p.name.es}</p>
          </figure>
        </section>

        <LaceEdge />
        {/* la carta: every cake on its own doily, tap to order it */}
        <section id="carta" className="bg-[#fdf2f0] pb-16 pt-12 md:pb-24 md:pt-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-4xl md:text-6xl">La carta</h2>
            <p className="mt-3 max-w-[52ch] text-[#4a3a36]">Las tartas de cada día. Toca una para pedirla por WhatsApp; la preparamos con 48 horas.</p>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
              {HOUSE.map((c) => (
                <li key={c.p.id}>
                  <a href={cakeMsg(c.p.name.es)} className="cake-tap group block text-center">
                    <OnDoily img={c.img} alt="" size="(min-width:768px) 30vw, 45vw" box="aspect-[5/3.4]" />
                    <h3 className="-mt-3 text-xl leading-tight md:text-2xl">{c.p.name.es}</h3>
                    <p className="mt-1 text-[15px]"><span className="font-semibold" style={{ color: DEEP }}>{c.price}</span><span className="text-[#5b4a45]"> · {c.p.serves?.es}</span></p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <LaceEdge flip tone="#fdf2f0" />

        {/* the tall line on one long lace runner */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="max-w-[16ch] text-4xl md:text-6xl">Cinco capas, 2,5 kg</h2>
              <p className="max-w-[40ch] text-[#4a3a36]">Siete tartas altas para 15 personas. Todas a 100 €.</p>
            </div>
          </div>
          <div className="mt-10 overflow-x-auto pb-4 [scrollbar-color:rgb(232_83_83/.35)_transparent]">
            <ul className="mx-auto flex w-max gap-6 px-5 md:gap-10">
              {TALL.map((c) => (
                <li key={c.p.id} className="w-[44vw] max-w-[220px] shrink-0">
                  <a href={cakeMsg(c.p.name.es)} className="cake-tap block text-center">
                    <OnDoily img={c.img} alt="" size="220px" box="aspect-[3/4]" />
                    <h3 className="-mt-3 text-lg leading-tight md:text-xl">{c.p.name.es}</h3>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* weddings */}
        <section id="bodas" className="bg-[#fffdfb] pb-16 md:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_1fr]">
            <div className="mx-auto w-full max-w-[380px]">
              <OnDoily img={CAKE_IMG["boda-blanca"]} alt="Tarta de boda de tres pisos con rosas blancas" size="380px" />
            </div>
            <div>
              <h2 className="text-4xl md:text-6xl">Tartas de boda</h2>
              <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-[#4a3a36]">Diseñamos tu tarta, te invitamos a probar los rellenos y nos ocupamos de la entrega. También mesas dulces y catering salado y dulce.</p>
              <ul className="mt-8 divide-y" style={{ borderColor: "rgb(232 83 83 / .3)" }}>
                {WEDDING.map((c) => (
                  <li key={c.p.id} className="flex items-baseline justify-between gap-4 py-4" style={{ borderColor: "rgb(232 83 83 / .3)" }}>
                    <span><span className="block font-[Bodoni_Moda] text-2xl">{c.p.name.es}</span><span className="text-sm text-[#5b4a45]">{c.p.serves?.es}</span></span>
                    <span className="shrink-0 text-lg font-semibold" style={{ color: DEEP }}>desde {c.price}</span>
                  </li>
                ))}
              </ul>
              <a href={waLink("Hola, nos casamos y queremos pedir presupuesto para la tarta de boda.")} className="btn-thread mt-8 inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-white" style={{ background: DEEP }}><WA />Pedir presupuesto</a>
            </div>
          </div>
        </section>
      </main>

      <LaceEdge tone="#fdf2f0" />
      <footer id="tienda" className="bg-[#fdf2f0]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <p className="font-[Bodoni_Moda] text-3xl">PoTiPa</p>
            <p className="mt-1 italic text-[#4a3a36]">Pastelería &amp; Dolcería</p>
            <p className="mt-4 text-[15px] leading-relaxed">{SHOP.address}</p>
          </div>
          <dl className="text-[15px]">
            {HOURS.map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-b py-2 last:border-0" style={{ borderColor: "rgb(232 83 83 / .3)" }}><dt>{a}</dt><dd className="tabular-nums">{b}</dd></div>)}
          </dl>
          <div className="flex flex-col items-start gap-3">
            <a href={waLink("Hola, me gustaría encargar una tarta.")} className="btn-thread inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-white" style={{ background: DEEP }}><WA />Escríbenos por WhatsApp</a>
            <a href={SHOP.instagram} className="underline underline-offset-4">Instagram @potipa.blanes</a>
            <a href={`tel:${SHOP.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{SHOP.phone}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
