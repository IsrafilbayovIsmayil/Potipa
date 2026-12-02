import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada | PoTiPa", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-script text-4xl text-coral">Vaya…</p>
      <h1 className="mt-2 font-serif-d text-5xl md:text-6xl">Esta página no existe</h1>
      <p className="mt-4 text-lg text-black/70">Puede que el enlace haya cambiado. Las tartas siguen en su sitio.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/es" className="btn bg-cocoa px-7 text-cream transition-colors hover:bg-coral">Volver al inicio</Link><Link href="/es/tartas" className="btn border border-black/40 px-7 transition-colors hover:bg-cocoa hover:text-cream">Ver tartas</Link></div>
    </main>
  );
}
