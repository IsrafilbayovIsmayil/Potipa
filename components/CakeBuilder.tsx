"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import CakeArt, { sliceLegend } from "@/components/CakeArt";
import { BORDERS, BUILDER_T, COLOURS, CREAMS, DEFAULT_DESIGN, DRIPS, EXTRAS, EXTRAS_DECOR, FINISHES, MAX_EXTRAS, SIZES, SPONGES, TOPPINGS, describe, type Design, type Opt } from "@/lib/builder";
import Link from "next/link";
import { waLink } from "@/lib/wa";
import { WaIcon } from "./Header";
import { eur } from "@/lib/products";
import type { Locale } from "@/lib/i18n";
import { SHOP } from "@/lib/shop";

const STEPS = ["st_size", "st_inside", "st_outside", "st_decor", "st_send"] as const;
const MAX_PHOTOS = 4;

/** Downscale a phone photo before upload so it goes up fast on mobile data. */
async function shrink(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob((b) => res(b ?? file), "image/jpeg", 0.85));
  } catch { return file; }
}

export default function CakeBuilder({ locale }: { locale: Locale }) {
  const T = BUILDER_T[locale];
  const [d, setD] = useState<Design>(DEFAULT_DESIGN);
  const [step, setStep] = useState(0);
  const [view, setView] = useState<"out" | "in">("out");
  const [photos, setPhotos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [upErr, setUpErr] = useState(false);
  const [canUpload, setCanUpload] = useState<boolean | null>(null);
  useEffect(() => { fetch("/api/upload").then((r) => r.json()).then((j) => setCanUpload(!!j.ok)).catch(() => setCanUpload(false)); }, []);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const set = <K extends keyof Design>(k: K, v: Design[K]) => setD((x) => ({ ...x, [k]: v }));
  const toggle = (k: "extras" | "toppings" | "decor", id: string, max: number) =>
    setD((x) => { const cur = x[k]; return { ...x, [k]: cur.includes(id) ? cur.filter((y) => y !== id) : cur.length >= max ? cur : [...cur, id] }; });
  const size = SIZES.find((s) => s.id === d.size)!;
  const ctrl = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const goStep = (i: number) => {
    setStep(i); setView(i === 1 ? "in" : "out");
    const el = ctrl.current; if (!el) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const off = mobile ? 61 + (preview.current?.offsetHeight ?? 0) : 90;
    const top = el.getBoundingClientRect().top + window.scrollY - off - 8;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
  };

  const minDate = useMemo(() => { const t = new Date(Date.now() + 2 * 864e5); return t.toISOString().slice(0, 10); }, []);

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true); setUpErr(false);
    try {
      const { upload } = await import("@vercel/blob/client");
      for (const f of Array.from(files).slice(0, MAX_PHOTOS - photos.length)) {
        const blob = await shrink(f);
        const r = await Promise.race([upload(`encargos/${Date.now()}-${f.name.replace(/[^\w.-]/g, "_").replace(/\.\w+$/, "")}.jpg`, blob, { access: "public", handleUploadUrl: "/api/upload", contentType: "image/jpeg" }),
          new Promise<never>((_, rej) => setTimeout(() => rej(new Error("timeout")), 45_000))]);
        setPhotos((p) => [...p, r.url]);
      }
    } catch { setUpErr(true); }
    setUploading(false);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const r = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, kind: "custom", design: d, photos, locale }) });
      if (!r.ok) throw new Error();
      setState("ok");
    } catch { setState("err"); }
  }

  
  const input = "scroll-mt-[calc(27svh+140px)] md:scroll-mt-28 w-full rounded-xl border border-black/30 bg-white px-4 py-3.5 text-[15px] outline-none transition focus:border-coral";
  const label = "mb-1.5 block text-xs font-semibold text-black/65";

  if (state === "ok") return (
    <div className="mx-auto max-w-xl py-10 text-center">
      <CakeArt design={d} className="mx-auto h-72 w-auto" idPrefix="ok" />
      <h2 className="mt-4 font-serif-d text-4xl md:text-5xl">{T.ok_t}</h2>
      <p className="mt-3 text-black/70">{T.ok_d}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={waLink(T.wa_intro)} target="_blank" rel="noopener noreferrer" className="btn gap-2 bg-coral px-7 text-white hover:bg-coral-dark"><WaIcon className="h-5 w-5" />{T.wa_send}</a>
        <button onClick={() => { setState("idle"); setStep(0); setPhotos([]); }} className="btn border border-cocoa/30 px-7 hover:bg-cocoa hover:text-white">{T.again}</button>
      </div>
    </div>
  );

  return (
    <div className="md:grid md:grid-cols-[1.05fr_1fr] md:gap-12">
      {/* preview */}
      <div ref={preview} className="sticky top-[61px] z-20 -mx-4 border-b border-black/5 bg-white px-4 pb-2 pt-1 md:top-24 md:mx-0 md:self-start md:bg-transparent md:p-0">
        <div className="relative mx-auto h-[27svh] max-h-[280px] md:h-[min(54svh,520px)] md:max-h-none">
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(closest-side,var(--color-peach),transparent)] opacity-70" aria-hidden />
          {view === "out" ? <CakeArt design={d} locale={locale} className="relative h-full w-full" /> : (
            <div className="relative flex h-full items-center justify-center gap-3 md:gap-6">
              <CakeArt design={d} view="in" labels={false} locale={locale} className="h-full max-w-[52%] shrink-0" />
              <ul className="min-w-0 space-y-1.5 text-[13px] leading-tight md:space-y-2.5 md:text-base">
                {sliceLegend(d, locale).map((l) => <li key={l.label} className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 shrink-0 rounded-full ring-1 ring-black/15 md:h-4 md:w-4" style={{ background: l.c }} />{l.label}</li>)}
              </ul>
            </div>
          )}
        </div>
        <div className="mt-1 flex items-center justify-between gap-3 md:mt-4">
          <div role="tablist" className="inline-flex rounded-full bg-stage-2 p-1 text-sm">
            {(["out", "in"] as const).map((v) => (
              <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition md:px-4 md:text-sm ${view === v ? "bg-white font-semibold shadow-sm" : "text-black/65"}`}>{v === "out" ? T.v_out : T.v_in}</button>
            ))}
          </div>
          <p className="text-right leading-tight">{size.fromCents == null ? <span className="block text-sm font-semibold text-coral-dark md:text-base">{T.price_quote}</span> : <span className="flex items-baseline justify-end gap-1.5 whitespace-nowrap"><span className="text-xs text-black/65 md:text-sm">{T.from}</span><span className="text-2xl font-semibold leading-none text-coral-dark md:text-3xl">{eur(size.fromCents, locale)}</span></span>}<span className="text-[11px] text-black/65 md:text-xs">{size.serves[locale]}</span></p>
        </div>
      </div>

      {/* controls */}
      <div ref={ctrl} className="mt-5 md:mt-0">
        <ol ref={tabs} className="relative grid grid-cols-5" aria-label="Pasos">
          <span aria-hidden className="absolute left-[10%] right-[10%] top-[17px] h-px bg-black/15" />
          <span aria-hidden className="absolute left-[10%] top-[17px] h-px bg-cocoa transition-all duration-300" style={{ width: `${step * 20}%` }} />
          {STEPS.map((s, i) => (
            <li key={s} className="relative">
              <button onClick={() => goStep(i)} aria-current={step === i ? "step" : undefined} className="group flex w-full flex-col items-center gap-1.5 rounded-xl px-0.5 py-0.5 text-center">
                <span className={`grid h-[35px] w-[35px] place-items-center rounded-full border text-sm font-semibold transition ${step === i ? "border-cocoa bg-cocoa text-white" : i < step ? "border-cocoa bg-white text-cocoa" : "border-black/20 bg-white text-black/65 group-hover:border-black/45"}`}>{i < step ? "✓" : i + 1}</span>
                <span className={`whitespace-nowrap text-[11px] leading-tight sm:text-xs md:text-[13px] ${step === i ? "font-semibold text-cocoa" : "max-[379px]:sr-only text-black/65"}`}>{T[s]}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-7 space-y-8">
          {step === 0 && (
            <Group title={T.s_size}>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {SIZES.filter((s) => s.tiers === 1).map((s) => (
                  <button key={s.id} onClick={() => set("size", s.id)} aria-pressed={d.size === s.id}
                    className={`rounded-2xl border-2 bg-white px-4 py-3.5 text-left transition ${d.size === s.id ? "border-coral" : "border-black/10 hover:border-black/30"}`}>
                    <span className="block font-semibold">{s.label[locale]}</span>
                    <span className="block text-sm text-black/65">{s.serves[locale]}</span>
                    <span className="mt-1 block text-sm text-coral-dark">{s.fromCents == null ? T.price_quote : `${T.from} ${eur(s.fromCents, locale)}`}</span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-black/65">{T.price_note}</p>
              <Link href={`/${locale}#bodas`} className="u-line mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-coral-dark">{T.wedding_link}</Link>
            </Group>
          )}

          {step === 1 && (<>
            <Group title={T.s_sponge}><Chips list={SPONGES} sel={[d.sponge]} onPick={(id) => set("sponge", id)} locale={locale} /></Group>
            <Group title={T.s_cream}><Chips list={CREAMS} sel={[d.cream]} onPick={(id) => set("cream", id)} locale={locale} /></Group>
            <Group title={T.s_extras} hint={T.s_extras_hint}>
              <div className="space-y-4">
                {([[T.g_layers, (x: string) => !/^(mousse|ch|m)-/.test(x)], [T.g_mousse, (x: string) => x.startsWith("mousse-")], [T.g_cheese, (x: string) => x.startsWith("ch-")], [T.g_jam, (x: string) => x.startsWith("m-")]] as const).map(([lab, f]) => (
                  <div key={lab}>
                    <p className="mb-2 text-xs font-semibold text-black/65">{lab}</p>
                    <Chips list={EXTRAS.filter((o) => f(o.id))} sel={d.extras} onPick={(id) => toggle("extras", id, MAX_EXTRAS)} locale={locale} full={d.extras.length >= MAX_EXTRAS} />
                  </div>
                ))}
              </div>
              {d.extras.length >= MAX_EXTRAS && <p className="mt-3 text-sm text-black/65" role="status">{T.limit_note}</p>}
            </Group>
          </>)}

          {step === 2 && (<>
            <Group title={T.s_colour}>
              <div className="flex flex-wrap items-center gap-2.5">
                {COLOURS.map((c) => (
                  <button key={c.id} onClick={() => set("colour", c.color!)} aria-pressed={d.colour === c.color} title={c.label[locale]} aria-label={c.label[locale]}
                    className={`h-11 w-11 rounded-full ring-offset-2 transition ${d.colour === c.color ? "ring-2 ring-coral" : "ring-1 ring-black/15"}`} style={{ background: c.color }} />
                ))}
                <label className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-black/15 px-3 text-sm hover:border-black/35">
                  <input type="color" value={d.colour} onChange={(e) => set("colour", e.target.value)} className="h-6 w-6 cursor-pointer rounded-full border-0 bg-transparent p-0" />{T.custom}
                </label>
              </div>
            </Group>
            <Group title={T.s_finish}><Chips list={FINISHES} sel={[d.finish]} onPick={(id) => set("finish", id)} locale={locale} /></Group>
            <Group title={T.s_drip}><Chips list={DRIPS} sel={[d.drip]} onPick={(id) => set("drip", id)} locale={locale} /></Group>
          </>)}

          {step === 3 && (<>
            <Group title={T.s_border_top}><Chips list={BORDERS} sel={[d.borderTop]} onPick={(id) => set("borderTop", id)} locale={locale} /></Group>
            <Group title={T.s_border_bottom}><Chips list={BORDERS} sel={[d.borderBottom]} onPick={(id) => set("borderBottom", id)} locale={locale} /></Group>
            <Group title={T.s_toppings} hint={T.s_toppings_hint}>
              <Chips list={TOPPINGS} sel={d.toppings} onPick={(id) => toggle("toppings", id, 3)} locale={locale} full={d.toppings.length >= 3} />
              {d.toppings.length >= 3 && <p className="mt-3 text-sm text-black/65" role="status">{T.limit_note}</p>}
            </Group>
            <Group title={T.s_decor}><Chips list={EXTRAS_DECOR} sel={d.decor} onPick={(id) => toggle("decor", id, 7)} locale={locale} /></Group>
            <div className={`grid gap-4 ${d.decor.includes("topper") ? "sm:grid-cols-2" : ""}`}>
              <div><label className={label} htmlFor="b-text">{T.s_text}</label><input id="b-text" maxLength={40} value={d.text} onChange={(e) => set("text", e.target.value)} placeholder={T.s_text_ph} className={input} /></div>
              {d.decor.includes("topper") && <div><label className={label} htmlFor="b-top">{T.s_topper}</label><input id="b-top" maxLength={24} value={d.topperText} onChange={(e) => set("topperText", e.target.value)} placeholder={T.s_topper_ph} className={input} /></div>}
            </div>
          </>)}

          {step === 4 && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-black/10 bg-white p-5">
                <p className="font-serif-d text-2xl">{T.summary}</p>
                <dl className="mt-3 divide-y divide-black/5 text-sm">
                  {describe(d, locale).map((r) => {
                    const back = [T.s_size].includes(r.k) ? 0 : [T.s_sponge, T.s_cream, T.s_extras].includes(r.k) ? 1 : [T.s_colour, T.s_drip].includes(r.k) ? 2 : 3;
                    return (
                      <div key={r.k} className="flex items-baseline gap-3 py-2">
                        <dt className="w-28 shrink-0 text-black/65">{r.k}</dt>
                        <dd className="min-w-0 flex-1">{r.v}</dd>
                        <button type="button" onClick={() => goStep(back)} className="u-line shrink-0 text-xs font-semibold text-coral-dark">{T.edit}</button>
                      </div>
                    );
                  })}
                </dl>
              </div>
              <a href={waLink([T.wa_intro, ...describe(d, locale).map((r) => `• ${r.k}: ${r.v}`), `${size.fromCents == null ? T.price_quote : `${T.from} ${eur(size.fromCents, locale)}`}`].join("\n"))} target="_blank" rel="noopener noreferrer"
                className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-coral text-base font-bold text-white transition-colors hover:bg-coral-dark">
                <WaIcon className="h-5 w-5" />{T.wa_send}
              </a>
              <p className="text-center text-sm text-black/65">{T.or_web}</p>
            <form onSubmit={submit} className="space-y-4">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <Group title={T.photos} note={canUpload === false ? T.photos_wa : T.photos_hint}>
                {canUpload === false ? (
                  <a href={`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(T.photos_wa_msg)}`} target="_blank" rel="noopener noreferrer" className="btn border border-cocoa/25 px-6 text-sm">{T.photos_wa_cta}</a>
                ) : (
                <div className="flex flex-wrap gap-2.5">
                  {photos.map((u) => (
                    <span key={u} className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={u} alt="" className="h-20 w-20 rounded-xl object-cover ring-1 ring-black/10" />
                      <button type="button" onClick={() => setPhotos((p) => p.filter((x) => x !== u))} aria-label="×" className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-cocoa text-xs text-white">×</button>
                    </span>
                  ))}
                  {photos.length < MAX_PHOTOS && (
                    <label className={`grid h-20 w-20 cursor-pointer place-items-center rounded-xl border border-dashed border-black/30 text-center text-xs text-black/65 hover:border-coral ${uploading ? "animate-pulse" : ""}`}>
                      <input type="file" accept="image/*" multiple className="sr-only" disabled={uploading} onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
                      <span><span className="block text-2xl leading-none">+</span>{uploading ? T.photos_up : T.photos_add}</span>
                    </label>
                  )}
                </div>
                )}
                {upErr && <p role="alert" className="mt-2 text-sm text-coral-dark">{T.photos_err} <a className="underline" href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>}
              </Group>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className={label} htmlFor="b-name">{T.name}</label><input id="b-name" name="name" required minLength={2} autoComplete="name" className={input} /></div>
                <div><label className={label} htmlFor="b-phone">{T.phone}</label><input id="b-phone" name="phone" required type="tel" autoComplete="tel" className={input} /></div>
                <div><label className={label} htmlFor="b-date">{T.date}</label><input id="b-date" name="date" type="date" min={minDate} className={input} /></div>
              </div>
              <div><label className={label} htmlFor="b-msg">{T.msg}</label><textarea id="b-msg" name="message" rows={3} placeholder={T.msg_ph} className={input} /></div>
              {state === "err" && <p role="alert" className="text-sm text-coral-dark">{T.err}</p>}
              <button disabled={state === "sending" || uploading} className="h-14 w-full rounded-xl border border-cocoa/30 text-base font-bold text-cocoa transition hover:border-cocoa hover:bg-cocoa hover:text-white disabled:opacity-60">{state === "sending" ? T.sending : T.send}</button>
            </form>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-between gap-3">
          {step > 0 ? <button onClick={() => goStep(step - 1)} className="btn border border-cocoa/25 px-6">{T.back}</button> : <span />}
          {step < STEPS.length - 1 && <button onClick={() => goStep(step + 1)} className="btn bg-cocoa px-8 text-white hover:bg-black">{T.next}</button>}
        </div>
      </div>
    </div>
  );
}

function Group({ title, hint, note, children }: { title: string; hint?: string; note?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 font-serif-d text-2xl">{title}{hint && <span className="ml-2 align-middle font-sans text-xs text-black/65">{hint}</span>}</legend>
      {note && <p className="-mt-1.5 mb-3 text-sm text-black/65">{note}</p>}
      {children}
    </fieldset>
  );
}

function Chips({ list, sel, onPick, locale, full = false }: { list: Opt[]; sel: string[]; onPick: (id: string) => void; locale: Locale; full?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((o) => {
        const on = sel.includes(o.id);
        return (
          <button key={o.id} type="button" onClick={() => onPick(o.id)} aria-pressed={on} disabled={full && !on}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${on ? "border-cocoa bg-cocoa text-white" : "border-black/15 bg-white hover:border-black/35 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-black/15"}`}>
            {o.color && <span aria-hidden className="h-4 w-4 rounded-full ring-1 ring-black/15" style={{ background: o.color }} />}
            {o.label[locale]}
          </button>
        );
      })}
    </div>
  );
}
