import type { Metadata } from "next";
import { bakeryJsonLd, pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import WeddingForm from "@/components/WeddingForm";
import HeroScene from "@/components/HeroScene";
import CategoryStrip from "@/components/CategoryStrip";
import Vitrina, { TALL } from "@/components/Vitrina";
import BuilderCta from "@/components/BuilderCta";
import InstaCarousel from "@/components/InstaCarousel";
import CakeSpin from "@/components/CakeSpin";
import LazyVideo from "@/components/LazyVideo";
import WeddingGallery from "@/components/WeddingGallery";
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
  const steps = [[d.s1t, d.s1d], [d.s2t, d.s2d], [d.s3t, d.s3d], [d.s4t, d.s4d]];

  return (
    <main className="bg-cream text-cocoa">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd(locale, d.w_sub)) }} />
      <HeroScene locale={locale} />

      <CategoryStrip locale={locale} />

      <section id="tartas" className="scroll-mt-16 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
            <div>
              <h2 className="font-serif-d text-5xl md:text-7xl">{d.vit_title}</h2>
              <p className="mt-3 max-w-md text-lg text-cocoa/75">{d.vit_sub}</p>
            </div>
            <Link href={`/${locale}/tartas`} className="btn border border-cocoa/30 px-7 transition-colors hover:bg-cocoa hover:text-white">{d.see_all}</Link>
          </div>
          <div className="mt-10"><Vitrina locale={locale} /></div>
          <div className="mt-20 text-center md:mt-28">
            <h3 className="font-serif-d text-4xl md:text-6xl">{d.big_title}</h3>
            <p className="mx-auto mt-3 max-w-md text-lg text-cocoa/75">{d.big_sub}</p>
          </div>
          <div className="mt-10"><Vitrina locale={locale} items={TALL} tall /></div>
          <BuilderCta locale={locale} />
        </div>
      </section>

      <CakeSpin locale={locale} />

      {/* HOW */}
      <section className="bg-stage-2 py-20 text-cocoa md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <h2 className="font-serif-d text-5xl md:text-7xl">{d.exp_title}</h2>
            <p className="mt-4 max-w-lg text-lg text-cocoa/75">{d.exp_sub}</p>
            <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {steps.map(([a, b], i) => (
                <li key={i} className="border-t border-black/15 pt-4">
                  <span className="font-serif-d text-4xl text-coral">{i + 1}</span>
                  <h3 className="mt-1 font-serif-d text-2xl">{a}</h3>
                  <p className="mt-1.5 leading-relaxed text-cocoa/75">{b}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={waLink(d.wa_hi)} target="_blank" rel="noopener noreferrer" className="btn gap-2 bg-coral px-7 text-white transition-colors hover:bg-cocoa"><WaIcon className="h-5 w-5" />{d.wa_order}</a>
              <Link href={`/${locale}/tartas/crear`} className="btn border border-cocoa/30 px-7 transition-colors hover:border-cocoa hover:bg-cocoa hover:text-white">{d.build_cta}</Link>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-sm">
            <LazyVideo src="/video/proceso.mp4" poster="/video/proceso-poster.jpg" label={d.proc_alt} className="aspect-[9/16] w-full rounded-[28px] object-cover shadow-[0_40px_70px_-30px_var(--color-shadow)]" />
            <figcaption className="mt-3 text-center text-sm text-cocoa/70">{d.proc_cap}</figcaption>
          </figure>
        </div>
      </section>

      {/* WEDDINGS */}
      <section id="bodas" className="scroll-mt-16 py-20 md:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <h2 className="font-serif-d text-5xl md:text-7xl">{d.sec_weddings}</h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-black/70">{d.sec_weddings_sub}</p>
          </div>
          <WeddingGallery locale={locale} />
        </div>
      </section>

      {/* FORM */}
      <section id="contacto" className="scroll-mt-16 py-20 md:py-32">
        <div className="mx-auto max-w-2xl px-5">
          <WeddingForm locale={locale} />
        </div>
      </section>

      {/* INSTAGRAM */}
      <section id="instagram" aria-labelledby="ig-h" className="overflow-hidden bg-stage py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 text-center">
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
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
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
