import type { Metadata } from "next";
import Link from "next/link";
import { HIDE_SITE_CHROME } from "@/lib/lab";

export const metadata: Metadata = { title: "Maquetas | PoTiPa", robots: { index: false, follow: false } };

const DIRECTIONS = [
  { slug: "atelier", name: "Atelier", line: "Bodas y tartas a medida primero, como la colección de una casa de moda: blanco, aire y el salmón del logo." },
  { slug: "blonda", name: "Blonda", line: "La blonda de papel y la base PoTiPa bajo cada tarta: encaje como fondo y bordes, salmón como hilo." },
  { slug: "corte", name: "Corte", line: "Cada tarta alta junto a su corte, con las cinco capas nombradas como en los carteles." },
  { slug: "encargo", name: "Libreta de encargos", line: "La página es el talonario de pedidos: rellenas el encargo y sale como mensaje de WhatsApp." },
];

export default async function Lab({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-16">
      <style>{HIDE_SITE_CHROME}</style>
      <h1 className="font-serif-d text-5xl">Maquetas</h1>
      <ul className="mt-10 divide-y divide-black/10 border-y border-black/10">
        {DIRECTIONS.map((d) => (
          <li key={d.slug}><Link href={`/${locale}/lab/${d.slug}`} className="block py-5 hover:bg-black/[.02]"><span className="block text-xl font-semibold">{d.name}</span><span className="mt-1 block text-black/70">{d.line}</span></Link></li>
        ))}
      </ul>
    </main>
  );
}
