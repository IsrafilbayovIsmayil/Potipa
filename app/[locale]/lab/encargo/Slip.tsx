"use client";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";

type Cake = { id: string; name: string; price: string; serves: string; img: { src: string; w: number; h: number }; group: string };

const RULE = "repeating-linear-gradient(to bottom, transparent 0 39px, #cfdcea 39px 40px)";

export default function Slip({ cakes, wa }: { cakes: Cake[]; wa: string }) {
  const [id, setId] = useState(cakes[0].id);
  const [date, setDate] = useState("");
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const slip = useRef<HTMLDivElement>(null);
  const c = cakes.find((k) => k.id === id)!;
  const min = useMemo(() => new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), []);
  const nice = date ? new Date(date + "T12:00").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }) : "";
  const msg = [`Hola, soy ${name || "…"}. Quiero encargar:`, `• ${c.name} (${c.serves}, ${c.price})`, nice && `• Para el ${nice}`, text && `• Texto en la tarta: «${text}»`].filter(Boolean).join("\n");
  const ready = !!date && name.trim().length > 1;

  const pick = (k: string) => { setId(k); slip.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  const groups = [...new Set(cakes.map((k) => k.group))];

  return (
    <>
      <section aria-labelledby="slip-h" className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-4 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:px-5 md:pt-8">
        {/* the order slip itself */}
        <div ref={slip} className="scroll-mt-4 relative self-start overflow-hidden rounded-[6px] bg-white shadow-[0_24px_60px_-30px_rgb(40_30_60/.45),0_2px_6px_rgb(40_30_60/.08)]">
          <div className="flex items-baseline justify-between border-b-2 border-[#e85353] px-5 pb-3 pt-5 md:px-8">
            <h1 id="slip-h" className="text-[1.9rem] font-semibold uppercase leading-none tracking-[.02em] md:text-[2.6rem]">Encargo</h1>
            <p className="text-right text-[13px] leading-tight text-[#41506a]">PoTiPa<br />Pastelería &amp; Dolcería</p>
          </div>
          <div className="relative px-5 pb-6 pt-1 md:px-8" style={{ backgroundImage: RULE, backgroundPositionY: "6px" }}>
            <span aria-hidden className="absolute bottom-0 left-3 top-0 w-px bg-[#e85353]/60 md:left-5" />
            <Field label="Tarta">
              <select value={id} onChange={(e) => setId(e.target.value)} className="hand w-full appearance-none bg-transparent text-[1.45rem] leading-[40px] md:text-[1.7rem] outline-none">
                {cakes.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
              </select>
            </Field>
            <Field label="Para · precio"><span className="hand whitespace-nowrap text-[1.45rem] leading-[40px] md:text-[1.7rem]">{c.serves} · {c.price}</span></Field>
            <Field label="Para el día">
              <input type="date" min={min} value={date} onChange={(e) => setDate(e.target.value)} className="hand w-full bg-transparent text-[1.35rem] leading-[40px] md:text-[1.6rem] outline-none" />
            </Field>
            <Field label="Texto en la tarta">
              <input value={text} maxLength={40} onChange={(e) => setText(e.target.value)} placeholder="Felicidades Alexa" className="hand w-full bg-transparent text-[1.45rem] leading-[40px] md:text-[1.7rem] outline-none placeholder:text-[#41506a]/45" />
            </Field>
            <Field label="Tu nombre">
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Marta" className="hand w-full bg-transparent text-[1.45rem] leading-[40px] md:text-[1.7rem] outline-none placeholder:text-[#41506a]/45" />
            </Field>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={ready ? `${wa}${encodeURIComponent(msg)}` : undefined} aria-disabled={!ready}
                onClick={(e) => { if (!ready) e.preventDefault(); }}
                className={`inline-flex h-12 items-center rounded-full px-6 font-semibold text-white transition-colors ${ready ? "bg-[#b4302d] hover:bg-[#1f2a3d]" : "cursor-not-allowed bg-[#b4302d]/45"}`}>
                Enviar el encargo por WhatsApp
              </a>
              {!ready && <p className="text-[14px] text-[#41506a]" role="status">Falta {!date ? "el día" : ""}{!date && name.trim().length < 2 ? " y " : ""}{name.trim().length < 2 ? "tu nombre" : ""}.</p>}
            </div>
            <p className="mt-4 text-[13px] text-[#41506a]">Te contestamos por WhatsApp para confirmar. Encárgala con al menos 2 días.</p>
          </div>
        </div>

        {/* the cake being ordered, whole */}
        <figure className="relative hidden flex-col items-center justify-end md:flex">
          <Image key={c.id} src={c.img.src} alt={c.name} width={c.img.w} height={c.img.h} sizes="380px" priority className="slip-in h-auto max-h-[520px] w-auto max-w-full" />
          <span aria-hidden className="mt-1 block h-3 w-3/4 rounded-[50%] bg-[radial-gradient(closest-side,rgb(40_30_60/.22),transparent)]" />
          {text && <figcaption className="hand mt-3 text-center text-3xl text-[#b4302d]">«{text}»</figcaption>}
        </figure>
      </section>

      {/* the price sheet beside the till: every cake, tap one to put it on the slip */}
      <section aria-labelledby="sheet-h" className="border-t border-dashed border-[#41506a]/40 bg-[#f6f8fb] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-5">
          <h2 id="sheet-h" className="text-3xl font-semibold uppercase tracking-[.02em] md:text-4xl">Hoja de precios</h2>
          <p className="mt-2 text-[#41506a]">Toca una tarta para ponerla en el encargo.</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-14">
            {groups.map((g) => (
              <div key={g}>
                <h3 className="border-b-2 border-[#1f2a3d] pb-2 text-lg font-semibold uppercase tracking-[.04em]">{g}</h3>
                <ul>
                  {cakes.filter((k) => k.group === g).map((k) => (
                    <li key={k.id}>
                      <button onClick={() => pick(k.id)} aria-pressed={k.id === id}
                        className={`grid w-full grid-cols-[56px_1fr_auto] items-center gap-4 border-b border-[#41506a]/20 py-3 text-left transition-colors hover:bg-white ${k.id === id ? "bg-white" : ""}`}>
                        <Image src={k.img.src} alt="" width={k.img.w} height={k.img.h} sizes="56px" className="mx-auto h-14 w-auto" />
                        <span><span className="block text-[17px] font-semibold leading-tight">{k.name}</span><span className="text-[14px] text-[#41506a]">{k.serves}</span></span>
                        <span className="text-lg font-semibold tabular-nums text-[#b4302d]">{k.price}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid grid-cols-[5.6rem_1fr] items-end gap-2 pl-4 md:grid-cols-[10rem_1fr] md:gap-3 md:pl-6">
      <span className="pb-[10px] text-[10.5px] font-semibold uppercase leading-none tracking-[.05em] text-[#41506a] md:text-[12px]">{label}</span>
      <span className="min-w-0">{children}</span>
    </label>
  );
}
