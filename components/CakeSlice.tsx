"use client";
import Image from "next/image";
import { useState } from "react";

export type SliceCake = { id: string; name: string; price: string; serves: string; aria: string; wa: string; img: { src: string; w: number; h: number }; layers: { name: string; colour: string }[] };
type Cake = SliceCake;

const wave = (x0: number, w: number, y: number, amp: number, seed: number) =>
  Array.from({ length: 8 }, (_, k) => `Q${x0 + (k + 0.5) * (w / 8)} ${y + (((k + seed) % 2) ? amp : -amp)} ${x0 + (k + 1) * (w / 8)} ${y}`).join("");

/** A slice drawn from the poster's own list of layers, bottom layer first, with a label on each. */
function Slice({ cake, labels = true }: { cake: Cake; labels?: boolean }) {
  // poster order reads top to bottom of the recipe; bake it as a stack: sponge at the base, repeated between the other layers
  const sponge = cake.layers[0];
  const others = cake.layers.slice(1);
  const stack: { name: string; colour: string; h: number; label: boolean }[] = [];
  others.forEach((l, i) => { stack.push({ ...sponge, h: 30, label: i === 0 }); stack.push({ ...l, h: 16, label: true }); });
  stack.push({ ...sponge, h: 30, label: false });
  const H = stack.reduce((a, s) => a + s.h, 0), x0 = 20, w = 210, base = 30 + H;
  let y = base;
  const placed = stack.map((s) => { y -= s.h; return { ...s, y }; });
  const labelled = placed.filter((s) => s.label).sort((a, b) => a.y - b.y);
  const top = placed[placed.length - 1].y, gap = H / labelled.length;
  return (
    <svg viewBox={`0 0 ${labels ? 520 : x0 + w + 14} ${base + 30}`} className="h-auto w-full" role="img" aria-label={cake.aria}>
      <rect x={x0 - 8} y={base} width={w + 16} height="8" rx="3" fill="#ece7e4" />
      <rect x={x0 - 4} y={placed[placed.length - 1].y - 6} width={w + 8} height={H + 6} rx="6" fill="#fbf4f1" />
      {placed.map((s, i) => (
        <path key={i} d={`M${x0} ${s.y + s.h} V${s.y + 2}${wave(x0, w, s.y + 2, 1.6, i)} V${s.y + s.h}Z`} fill={s.colour} />
      ))}
      {labels && labelled.map((s, i) => {
        const ly = top + (i + 0.5) * gap, my = s.y + s.h / 2;
        return (
          <g key={s.name}>
            <circle cx={x0 + w - 14} cy={my} r="3.2" fill="#1c1414" />
            <path d={`M${x0 + w - 14} ${my} H${x0 + w + 40} L${x0 + w + 62} ${ly} H${x0 + w + 74}`} fill="none" stroke="#1c1414" strokeWidth="1" />
            <text x={x0 + w + 80} y={ly + 5} fontSize="16" fill="#1c1414" fontFamily="Inter Tight Variable, sans-serif">{s.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Tall cakes, whole beside their cut, every layer named in the visitor's language. */
export default function CakeSlice({ cakes, t }: { cakes: SliceCake[]; t: { title: string; sub: string; pick: string; order: string } }) {
  const [i, setI] = useState(0);
  const c = cakes[i];
  return (
    <section aria-labelledby="corte-h" className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
      <h2 id="corte-h" className="font-serif-d text-[2.6rem] md:text-[4.5rem]">{t.title}</h2>
      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[#5c4f4b]">{t.sub}</p>

      <div className="mt-10 grid grid-cols-[0.55fr_1.45fr] items-end gap-3 md:grid-cols-[0.9fr_1.4fr] md:gap-10">
        <figure className="af-floor mx-auto flex h-[260px] w-full items-end justify-center md:h-[440px]">
          <Image key={c.id} src={c.img.src} alt={c.name} width={c.img.w} height={c.img.h} sizes="(min-width:768px) 340px, 40vw" className="af-rise h-auto max-h-full w-auto max-w-full" />
        </figure>
        <div className="contents md:block">
          <div className="af-rise" key={`s-${c.id}`}>
            <div className="hidden md:block"><Slice cake={c} /></div>
            <div className="flex items-center gap-3 md:hidden">
              <div className="w-[46%] shrink-0"><Slice cake={c} labels={false} /></div>
              <ul className="space-y-1.5 text-[13px] leading-tight">{c.layers.map((l) => <li key={l.name} className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 shrink-0 ring-1 ring-black/10" style={{ background: l.colour }} />{l.name}</li>)}</ul>
            </div>
          </div>
          <div className="col-span-2 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#1c1414]/15 pt-5">
            <p className="text-2xl font-light tracking-[-.02em] md:text-3xl">{c.name}</p>
            <p className="text-[15px] text-[#5c4f4b]"><span className="text-lg font-semibold text-coral-dark">{c.price}</span> · {c.serves}</p>
            <a href={c.wa} target="_blank" rel="noopener noreferrer" className="btn ml-auto bg-coral px-6 text-white transition-colors hover:bg-[#1c1414]">{t.order}</a>
          </div>
        </div>
      </div>

      <div role="radiogroup" aria-label={t.pick} className="mt-10 flex gap-2 overflow-x-auto pb-2 md:gap-3">
        {cakes.map((k, n) => (
          <button key={k.id} role="radio" aria-checked={n === i} onClick={() => setI(n)}
            className={`flex shrink-0 flex-col items-center gap-1 border px-3 pb-2 pt-3 transition-colors ${n === i ? "border-[#1c1414]" : "border-transparent hover:border-[#1c1414]/25"}`}>
            <Image src={k.img.src} alt="" width={k.img.w} height={k.img.h} sizes="64px" className="h-16 w-auto" />
            <span className="max-w-[8rem] text-center text-[13px] leading-tight">{k.name}</span>
            <span aria-hidden className="mt-1 flex h-1.5 w-14 overflow-hidden">{k.layers.map((l) => <span key={l.name} className="flex-1" style={{ background: l.colour }} />)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
