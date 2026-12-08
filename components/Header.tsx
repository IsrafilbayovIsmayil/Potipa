"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_NAMES, locales, t, type Locale } from "@/lib/i18n";
import { waLink } from "@/lib/wa";

export function WaIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>;
}

export default function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const { count } = useCart();
  const path = usePathname() || `/${locale}`;
  const rest = path.replace(/^\/[a-z]{2}(?=\/|$)/, "");
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const links = [[`/${locale}#bodas`, d.nav_weddings], [`/${locale}/tartas`, d.nav_cakes], [`/${locale}#visita`, d.nav_contact]] as const;
  return (
    <header data-site-chrome className="sticky top-0 z-40 border-b border-black/10 bg-white text-cocoa">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
        <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label="PoTiPa">
          <Image src="/img/logo.png" alt="" width={38} height={38} className="rounded-full transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
          <span className="text-lg font-bold tracking-tight">PoTiPa</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map(([h, l]) => <Link key={h} href={h} className="u-line py-3">{l}</Link>)}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
          <details className="relative">
            <summary className="flex h-11 cursor-pointer list-none items-center gap-1.5 rounded-full border border-black/10 px-3 text-xs font-semibold hover:border-coral [&::-webkit-details-marker]:hidden">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>
              {locale.toUpperCase()}
            </summary>
            <ul className="absolute right-0 top-12 w-40 overflow-hidden rounded-2xl bg-white text-cocoa shadow-xl ring-1 ring-black/5">
              {locales.map((l) => (
                <li key={l}><Link href={`/${l}${rest}`} className={`block px-4 py-3 text-sm hover:bg-blush ${l === locale ? "font-semibold text-coral-dark" : ""}`}>{LOCALE_NAMES[l]}</Link></li>
              ))}
            </ul>
          </details>
          {count > 0 && (
            <Link href={`/${locale}/pedido`} aria-label={`${d.cart} (${count})`} className="relative grid h-11 w-11 place-items-center rounded-full border border-black/15 transition-colors hover:border-cocoa">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 11V6.5a3 3 0 0 1 6 0V11"/></svg>
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[11px] font-bold text-white">{count}</span>
            </Link>
          )}
          <a href={waLink(d.wa_hi)} target="_blank" rel="noopener noreferrer" aria-label={d.wa_order} className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-coral px-3 text-sm font-semibold text-white transition-colors hover:bg-cocoa sm:px-4">
            <WaIcon className="h-5 w-5 sm:h-4 sm:w-4" />
            <span className="hidden min-[400px]:inline">{d.wa_btn}</span>
          </a>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="m-nav" aria-label={d.nav_menu} className="grid h-11 w-11 place-items-center rounded-full border border-black/15 md:hidden">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      <nav id="m-nav" hidden={!open} className="border-t border-black/10 bg-white md:hidden">
        <ul className="mx-auto max-w-6xl px-4 py-2">
          {links.map(([h, l]) => <li key={h}><Link href={h} onClick={() => setOpen(false)} className="flex h-14 items-center border-b border-black/5 font-serif-d text-2xl">{l}</Link></li>)}
          <li><Link href={`/${locale}/tartas/crear`} onClick={() => setOpen(false)} className="flex h-14 items-center border-b border-black/5 font-serif-d text-2xl">{d.build_cta}</Link></li>
          <li className="py-3"><a href={waLink(d.wa_hi)} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-coral font-semibold text-white"><WaIcon className="h-5 w-5" />{d.wa_order}</a></li>
        </ul>
      </nav>
    </header>
  );
}
