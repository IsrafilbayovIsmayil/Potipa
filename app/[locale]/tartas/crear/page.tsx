import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CakeBuilder from "@/components/CakeBuilder";
import { BUILDER_T } from "@/lib/builder";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "es";
  const T = BUILDER_T[locale];
  return pageMeta(locale, "/tartas/crear", `${T.title} | PoTiPa Blanes`, T.sub);
}

export default async function Crear({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const T = BUILDER_T[locale];
  return (
    <main className="bg-white text-cocoa">
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-8 md:pt-14">
        <div className="mb-4 md:mb-10">
          <h1 className="font-serif-d text-4xl md:text-7xl">{T.title}</h1>
          <p className="mt-2 max-w-xl text-black/70 md:mt-3 md:text-lg">{T.sub}</p>
        </div>
        <CakeBuilder locale={locale} />
      </section>
    </main>
  );
}
