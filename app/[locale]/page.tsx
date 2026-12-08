import type { Metadata } from "next";
import { bakeryJsonLd, pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import WeddingForm from "@/components/WeddingForm";
import InstaCarousel from "@/components/InstaCarousel";
import LazyVideo from "@/components/LazyVideo";
import WeddingQuote from "@/components/WeddingQuote";
import { CAKE_IMG } from "@/lib/cakes";
import { H } from "@/lib/home";
import { eur } from "@/lib/products";
import { isLocale, t } from "@/lib/i18n";
import { SHOP } from "@/lib/shop";
import { waLink } from "@/lib/wa";
import { WaIcon } from "@/components/Header";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "es";
  const d = t(locale);
  return pageMeta(locale, "", `PoTiPa | ${SHOP.tagline[locale]}, Blanes`, d.w_sub);
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const h = H[locale];
  const p2 = eur(32500, locale), p3 = eur(58000, locale);
  const COLLECTION = [
    { k: "boda-blanca", title: h.c1, spec: h.spec3, from: p3 },
    { k: "boda-100", title: h.c2, spec: `${h.spec3} · ${h.about100}`, from: p3 },
    { k: "azul", title: h.c3, spec: h.spec2, from: p2 },
    { k: "boda-50", title: h.c4, spec: `${h.spec2} · ${h.about50}`, from: p2 },
  ] as const;
  const Cake = ({ k, sizes, priority = false }: { k: keyof typeof CAKE_IMG; sizes: string; priority?: boolean }) => {
    const c = CAKE_IMG[k];
    return <Image src={c.src} alt="" width={c.w} height={c.h} sizes={sizes} priority={priority} className="h-auto max-h-full w-auto max-w-full" />;
  };

  return (
    <main className="bg-white text-[#1c1414]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd(locale, d.w_sub)) }} />

      {/* first viewport: the wedding cake, the offer, the quote in working form */}
      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-16 pt-6 md:grid-cols-[1fr_1.1fr_0.9fr] md:items-end md:gap-12 md:px-10 md:pb-24 md:pt-10">
        <div className="md:self-start md:pt-10">
          <h1 className="font-serif-d text-[3.2rem] leading-[.95] md:text-[5.6rem] lg:text-[6rem]">{h.title}</h1>
          <p className="mt-6 max-w-[30ch] text-lg leading-relaxed text-[#5c4f4b]">{h.lead}</p>
        </div>
        <figure className="af-floor af-rise relative flex h-[46svh] max-h-[680px] min-h-[340px] items-end justify-center pb-px md:h-[62svh] md:min-h-[420px]">
          <Image src={CAKE_IMG["boda-blanca"].src} alt={h.c1} width={CAKE_IMG["boda-blanca"].w} height={CAKE_IMG["boda-blanca"].h} sizes="(min-width:768px) 420px, 70vw" priority className="h-auto max-h-full w-auto max-w-full" />
        </figure>
        <div className="md:pb-2"><WeddingQuote locale={locale} /></div>
      </section>

      {/* the collection: whole cakes on one floor line */}
      <section id="coleccion" className="scroll-mt-16 border-t border-[#1c1414]/10 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-serif-d text-[2.6rem] md:text-[4.5rem]">{h.col_title}</h2>
            <p className="max-w-[38ch] text-[#5c4f4b]">{h.col_sub}</p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-4 md:gap-x-10">
            {COLLECTION.map((c) => (
              <li key={c.k}>
                <div className="af-floor flex h-[240px] items-end justify-center md:h-[380px]"><Cake k={c.k} sizes="(min-width:768px) 22vw, 44vw" /></div>
                <h3 className="mt-5 text-xl font-light tracking-[-.02em] md:text-2xl">{c.title}</h3>
                <p className="mt-1 text-[14px] text-[#5c4f4b]">{c.spec}</p>
                <p className="mt-1 text-[14px]">{h.from} <span className="font-semibold text-coral-dark">{c.from}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* details, editorial */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-20 md:grid-cols-[1.25fr_1fr] md:gap-16 md:px-10 md:pb-28">
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-4">
          <Image src="/img/real/boda-pisos.jpg" alt={h.det_a1} width={1170} height={1170} sizes="(min-width:768px) 40vw, 60vw" className="h-auto w-full" />
          <Image src="/img/real/boda-rosas.jpg" alt={h.det_a2} width={1170} height={1170} sizes="(min-width:768px) 24vw, 38vw" className="h-auto w-full" />
        </div>
        <div>
          <h2 className="font-serif-d text-[2.3rem] md:text-[3.8rem]">{h.det_title}</h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[#5c4f4b]">{h.det_text}</p>
        </div>
      </section>

      {/* the one salmon plate: how it works, in the shop's own words */}
      <section id="bodas" className="scroll-mt-16 bg-[#e85353]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:gap-16 md:px-10 md:py-28">
          <div>
            <h2 className="font-serif-d text-[2.6rem] text-white md:text-[4.5rem]">{h.pl_title}</h2>
            <ol className="mt-12 space-y-8">
              {[[h.p1t, h.p1], [h.p2t, h.p2], [h.p3t, h.p3]].map(([a, b]) => (
                <li key={a} className="grid gap-1 border-t border-white/40 pt-5 md:grid-cols-[14rem_1fr] md:gap-8">
                  <p className="text-xl font-medium text-white">{a}</p>
                  <p className="text-[17px] leading-relaxed text-[#2a0d0b]">{b}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-[17px] text-[#2a0d0b]">{h.pl_more}</p>
            <a href={waLink(h.pl_msg)} target="_blank" rel="noopener noreferrer" className="btn mt-8 h-14 bg-white px-8 text-[#1c1414] transition-colors hover:bg-[#1c1414] hover:text-white">{h.pl_cta}</a>
          </div>
          <LazyVideo src="/video/orquidea.mp4" poster="/video/orquidea.jpg" label={h.pl_video} className="mx-auto aspect-[9/16] w-full max-w-[360px] object-cover" />
        </div>
      </section>

      {/* long banquet cakes */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <h2 className="font-serif-d text-[2.3rem] md:text-[3.8rem]">{h.ban_title}</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-5">
          <figure><Image src="/img/real/boda-mr-frente.webp" alt={h.ban1_a} width={800} height={800} sizes="(min-width:768px) 45vw, 100vw" className="h-auto w-full" /><figcaption className="mt-3 text-[14px] text-[#5c4f4b]">{h.ban1}</figcaption></figure>
          <figure><Image src="/img/real/boda-vintage.jpg" alt={h.ban2_a} width={1170} height={1170} sizes="(min-width:768px) 45vw, 100vw" className="h-auto w-full" /><figcaption className="mt-3 text-[14px] text-[#5c4f4b]">{h.ban2}</figcaption></figure>
        </div>
      </section>

      {/* the enquiry form, for those who prefer it to WhatsApp */}
      <section id="contacto" className="scroll-mt-16 border-t border-[#1c1414]/10 py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-5">
          <WeddingForm locale={locale} />
        </div>
      </section>

      {/* made to order */}
      <section id="medida" className="scroll-mt-16 border-t border-[#1c1414]/10 py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] items-end gap-12 px-5 md:grid-cols-[0.9fr_1.4fr] md:px-10">
          <div>
            <h2 className="font-serif-d text-[2.6rem] md:text-[4.5rem]">{h.med_title}</h2>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-[#5c4f4b]">{h.med_text} <span className="font-semibold text-coral-dark">{eur(8000, locale)}</span>.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${locale}/tartas/crear`} className="btn bg-[#1c1414] px-6 text-white transition-colors hover:bg-coral">{h.med_build}</Link>
              <a href={waLink(h.med_msg)} target="_blank" rel="noopener noreferrer" className="btn gap-2 border border-[#1c1414]/30 px-6 transition-colors hover:border-[#1c1414]"><WaIcon className="h-4 w-4" />{h.med_write}</a>
            </div>
          </div>
          <ul className="af-floor grid grid-cols-2 items-end gap-6 md:gap-12">
            {(["olivia", "tarta-birthday"] as const).map((k) => <li key={k} className="flex h-[190px] items-end justify-center md:h-[300px]"><Cake k={k} sizes="(min-width:768px) 22vw, 44vw" /></li>)}
          </ul>
        </div>
      </section>

      {/* everything else, one line */}
      <section className="border-t border-[#1c1414]/10">
        <Link href={`/${locale}/tartas`} className="group mx-auto flex max-w-[1400px] flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-5 py-10 md:px-10">
          <span className="text-2xl font-light tracking-[-.02em] md:text-3xl">{h.carta_line}</span>
          <span className="shrink-0 text-[15px] text-[#5c4f4b] group-hover:underline group-hover:underline-offset-4">{h.carta_link} {eur(2500, locale)}</span>
        </Link>
      </section>

      {/* INSTAGRAM */}
      <section id="instagram" aria-labelledby="ig-h" className="overflow-hidden border-t border-[#1c1414]/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 text-center md:px-10">
          <h2 id="ig-h" className="font-serif-d text-4xl md:text-6xl">{d.ig_title}</h2>
          <p className="mx-auto mt-3 max-w-md text-lg text-cocoa/70">{d.ig_sub}</p>
        </div>
        <div className="mt-10 md:mt-14"><InstaCarousel labels={{ prev: d.prev, next: d.next, open: d.ig_open }} /></div>
        <div className="mt-8 text-center">
          <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="btn border border-cocoa/25 px-7 hover:bg-cocoa hover:text-white">{d.ig_follow}</a>
        </div>
      </section>

      {/* VISIT */}
      <section id="visita" className="scroll-mt-16 bg-white py-20 md:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 md:px-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/img/shop-front.jpg" alt="PoTiPa" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-serif-d text-5xl md:text-6xl">{d.visit_title}</h2>
            <p className="mt-5 text-lg">{SHOP.address}</p>
            <p className="mt-2 flex flex-wrap gap-x-6"><a className="u-line inline-flex min-h-11 items-center font-semibold text-coral-dark" href={`tel:${SHOP.phone.replace(/\s/g, "")}`}>{SHOP.phone}</a></p>
            <a href={waLink(d.wa_hi)} target="_blank" rel="noopener noreferrer" className="btn mt-4 gap-2 bg-coral px-7 text-white transition-colors hover:bg-cocoa"><WaIcon className="h-5 w-5" />{d.wa_order}</a>
            <div className="mt-6 max-w-sm text-[15px]">
              {[[d.hours_tsat, "10:00 – 14:00, 16:30 – 20:00"], [d.hours_sun, "10:00 – 14:00"], [d.hours_mon, d.closed]].map(([a, b], i) => (
                <p key={i} className="flex justify-between gap-4 border-b border-black/10 py-2 last:border-0"><span className="font-semibold">{a}</span><span className="text-black/65">{b}</span></p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 font-semibold">
              <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="u-line inline-flex min-h-11 items-center text-coral-dark">Instagram @potipa.blanes</a>
              <a href={SHOP.facebook} target="_blank" rel="noopener noreferrer" className="u-line inline-flex min-h-11 items-center text-coral-dark">Facebook</a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
