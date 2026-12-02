"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_NAMES, locales, t, type Locale } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const { count } = useCart();
  const path = usePathname() || `/${locale}`;
  const rest = path.replace(/^\/[a-z]{2}(?=\/|$)/, "");
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const links = [[`/${locale}#bodas`, d.nav_weddings], [`/${locale}/tartas`, d.nav_cakes], [`/${locale}#contacto`, d.nav_contact]] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white text-cocoa">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
        <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label="PoTiPa">
          <Image src="/img/logo.png" alt="" width={38} height={38} className="rounded-full transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
          <span className="text-lg font-bold tracking-tight">PoTiPa</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map(([h, l]) => <Link key={h} href={h} className="u-line py-3">{l}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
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
          <Link href={`/${locale}/pedido`} aria-label={d.cart} className="relative inline-flex h-11 items-center gap-2 rounded-full bg-coral px-4 text-sm font-semibold text-white transition-colors hover:bg-cocoa">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 11V6.5a3 3 0 0 1 6 0V11"/></svg>
            <span className="hidden sm:inline">{d.cart}</span>
            {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-coral-dark">{count}</span>}
          </Link>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="m-nav" aria-label={d.nav_menu} className="grid h-11 w-11 place-items-center rounded-full border border-black/15 md:hidden">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      <nav id="m-nav" hidden={!open} className="border-t border-black/10 bg-white md:hidden">
        <ul className="mx-auto max-w-6xl px-4 py-2">
          {links.map(([h, l]) => <li key={h}><Link href={h} onClick={() => setOpen(false)} className="flex h-14 items-center border-b border-black/5 font-serif-d text-2xl last:border-0">{l}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
