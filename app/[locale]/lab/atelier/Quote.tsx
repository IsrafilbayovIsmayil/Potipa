"use client";
import { useMemo, useState } from "react";

const OPTS = [
  { id: "50", label: "Unos 50", tiers: "dos pisos", from: "325 €" },
  { id: "100", label: "Unos 100", tiers: "tres pisos", from: "580 €" },
  { id: "otro", label: "Otro número", tiers: "", from: "" },
];

/** The wedding quote in its working form: guests and date become one WhatsApp message. */
export default function Quote({ wa }: { wa: string }) {
  const [g, setG] = useState("100");
  const [date, setDate] = useState("");
  const min = useMemo(() => new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10), []);
  const o = OPTS.find((x) => x.id === g)!;
  const nice = date ? new Date(date + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";
  const msg = ["Hola, nos casamos y queremos una tarta de boda.", g === "otro" ? "• Invitados: os lo contamos" : `• Invitados: unos ${g} (${o.tiers})`, nice && `• Fecha: ${nice}`, "¿Podemos hablar del diseño y la degustación?"].filter(Boolean).join("\n");
  return (
    <form className="w-full" onSubmit={(e) => { e.preventDefault(); window.open(`${wa}${encodeURIComponent(msg)}`, "_blank", "noopener"); }}>
      <fieldset>
        <legend className="text-[13px] text-[#5c4f4b]">Invitados</legend>
        <div className="mt-2 grid grid-cols-3 border border-[#1c1414]/20">
          {OPTS.map((x) => (
            <label key={x.id} className={`flex h-12 cursor-pointer items-center justify-center border-r border-[#1c1414]/20 text-[14px] transition-colors last:border-r-0 ${g === x.id ? "bg-[#1c1414] text-white" : "hover:bg-[#f7efed]"}`}>
              <input type="radio" name="g" value={x.id} checked={g === x.id} onChange={() => setG(x.id)} className="sr-only" />{x.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block">
        <span className="text-[13px] text-[#5c4f4b]">Fecha de la boda</span>
        <input type="date" min={min} value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-12 w-full border border-[#1c1414]/20 bg-white px-3 text-[15px] outline-none focus:border-[#1c1414]" />
      </label>
      <p className="mt-5 min-h-[1.5rem] text-[15px]" aria-live="polite">{o.from ? <>Tarta de {o.tiers}, <span className="font-semibold text-[#b4302d]">desde {o.from}</span></> : "Te proponemos tamaño y precio."}</p>
      <button className="mt-4 flex h-14 w-full items-center justify-center bg-[#c8473f] text-[15px] font-semibold text-white transition-colors hover:bg-[#1c1414]">Pedir presupuesto por WhatsApp</button>
      <p className="mt-3 text-[13px] text-[#5c4f4b]">Diseñamos la tarta con vosotros, os invitamos a probar los rellenos y nos ocupamos de la entrega.</p>
    </form>
  );
}
