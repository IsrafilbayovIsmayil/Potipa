import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Vitrina, { TALL } from "@/components/Vitrina";
import BuilderCta from "@/components/BuilderCta";
import Encargos from "@/components/Encargos";
import { isLocale, t } from "@/lib/i18n";
import CakeSlice from "@/components/CakeSlice";
import { TALL as TALL_CUT, layerColour, layersOf } from "@/lib/lab";
import { H, fill } from "@/lib/home";
import { waLink } from "@/lib/wa";
import { eur } from "@/lib/products";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "es";
  const d = t(locale);
  return pageMeta(locale, "/tartas", `${d.cat_title} | PoTiPa Blanes`, d.cat_sub);
}

export default async function Tartas({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const h = H[locale];
  const cut = TALL_CUT.map((c) => {
    const es = layersOf(c.p, "es"), loc = layersOf(c.p, locale);
    const layers = (loc.length === es.length ? loc : es).map((n, k) => ({ name: n, colour: layerColour(es[k]) }));
    const name = c.p.name[locale];
    return { id: c.p.id, name, price: c.p.priceCents == null ? "" : eur(c.p.priceCents, locale), serves: c.p.serves?.[locale] ?? "", img: c.img, layers,
      aria: fill(h.sl_aria, { name, layers: layers.map((l) => l.name).join(", ") }), wa: waLink(fill(h.sl_msg, { name })) };
  });
  return (
    <main className="text-cocoa">
      <section className="bg-white pb-20 pt-14 text-cocoa md:pb-28 md:pt-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h1 className="font-serif-d text-6xl md:text-8xl">{d.vit_title}</h1>
            <p className="mx-auto mt-4 max-w-md text-lg text-cocoa/75">{d.vit_sub}</p>
          </div>
          <div className="mt-12"><Vitrina locale={locale} /></div>
          <div className="mt-20 text-center md:mt-28">
            <h2 className="font-serif-d text-4xl md:text-6xl">{d.big_title}</h2>
            <p className="mx-auto mt-3 max-w-md text-lg text-cocoa/75">{d.big_sub}</p>
          </div>
          <div className="mt-10"><Vitrina locale={locale} items={TALL} tall /></div>
          <BuilderCta locale={locale} />
        </div>
      </section>
      <div className="border-t border-[#1c1414]/10 bg-white"><CakeSlice cakes={cut} t={{ title: h.sl_title, sub: h.sl_sub, pick: h.sl_pick, order: h.sl_order }} /></div>
      <section id="celebrar" className="scroll-mt-20 bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="font-serif-d text-5xl md:text-7xl">{d.enc_title}</h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-black/70">{d.enc_sub}</p>
          </div>
          <div className="mt-10"><Encargos locale={locale} /></div>
        </div>
      </section>
    </main>
  );
}
