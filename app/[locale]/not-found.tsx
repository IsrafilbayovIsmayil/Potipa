import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-script text-4xl text-coral">Vaya…</p>
      <h1 className="mt-2 font-serif-d text-5xl md:text-6xl">Esta página no existe</h1>
      <p className="mt-4 text-lg text-black/70">Puede que el enlace haya cambiado. Las tartas siguen en su sitio.</p>
      <Link href="/es" className="btn mt-8 bg-cocoa px-7 text-cream transition-colors hover:bg-coral">Volver al inicio</Link>
    </main>
  );
}
