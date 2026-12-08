"use client";
import { useMemo, useState } from "react";
import { DATE_LOCALE, H, fill } from "@/lib/home";
import type { Locale } from "@/lib/i18n";
import { eur } from "@/lib/products";
import { waLink } from "@/lib/wa";

/** The wedding quote in its working form: guests and date become one WhatsApp message.
 *  Prices are the shop's own (two tiers from 325 €, three from 580 €). */
export default function WeddingQuote({ locale }: { locale: Locale }) {
  const h = H[locale];
  const OPTS = [
    { id: "50", label: h.q_50, tiers: h.tiers2, cents: 32500 },
    { id: "100", label: h.q_100, tiers: h.tiers3, cents: 58000 },
    { id: "otro", label: h.q_other, tiers: "", cents: 0 },
  ];
  const [g, setG] = useState("100");
  const [date, setDate] = useState("");
  const min = useMemo(() => new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10), []);
  const o = OPTS.find((x) => x.id === g)!;
  const nice = date ? new Date(date + "T12:00").toLocaleDateString(DATE_LOCALE[locale], { day: "numeric", month: "long", year: "numeric" }) : "";
  const msg = [h.q_msg_hi, "• " + (g === "otro" ? h.q_msg_guests_other : fill(h.q_msg_guests, { n: g, tiers: o.tiers })), nice && "• " + fill(h.q_msg_date, { date: nice }), h.q_msg_end].filter(Boolean).join("\n");
  const line = o.cents ? fill(h.q_line, { tiers: o.tiers, price: "\u0000" }).split("\u0000") : null;
  return (
    <form className="w-full" onSubmit={(e) => { e.preventDefault(); window.open(waLink(msg), "_blank", "noopener"); }}>
      <fieldset>
        <legend className="text-[13px] text-[#5c4f4b]">{h.q_guests}</legend>
        <div className="mt-2 grid grid-cols-3 border border-[#1c1414]/20">
          {OPTS.map((x) => (
            <label key={x.id} className={`flex min-h-12 cursor-pointer items-center justify-center border-r border-[#1c1414]/20 px-1 text-center text-[14px] leading-tight transition-colors last:border-r-0 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 ${g === x.id ? "bg-[#1c1414] text-white" : "hover:bg-[#f7efed]"}`}>
              <input type="radio" name="guests" value={x.id} checked={g === x.id} onChange={() => setG(x.id)} className="sr-only" />{x.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block">
        <span className="text-[13px] text-[#5c4f4b]">{h.q_date}</span>
        <input type="date" min={min} value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-12 w-full border border-[#1c1414]/20 bg-white px-3 text-[15px] outline-none focus:border-[#1c1414]" />
      </label>
      <p className="mt-5 min-h-[1.5rem] text-[15px]" aria-live="polite">
        {line ? <>{line[0]}<span className="font-semibold text-coral-dark">{eur(o.cents, locale)}</span>{line[1]}</> : h.q_other_line}
      </p>
      <button className="mt-4 flex min-h-14 w-full items-center justify-center bg-coral px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#1c1414]">{h.q_btn}</button>
      <p className="mt-3 text-[13px] leading-relaxed text-[#5c4f4b]">{h.q_note}</p>
    </form>
  );
}
