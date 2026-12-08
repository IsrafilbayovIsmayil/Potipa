import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import { SHOP } from "@/lib/shop";
import { waLink } from "@/lib/wa";
import { WaIcon } from "./Header";

/** Same closing block on every public page: the real ordering channel, the address and the hours. */
export default function SiteFooter({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <footer data-site-chrome className="bg-[#1c1414] text-[#f4ecea]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr_1fr] md:px-10">
        <div>
          <p className="font-serif-d text-3xl leading-tight md:text-4xl">{d.f_made}</p>
          <a href={waLink(d.wa_hi)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center gap-2 whitespace-nowrap bg-coral px-6 font-semibold text-white transition-colors hover:bg-white hover:text-cocoa">
            <WaIcon className="h-5 w-5" />{d.foot_cta}
          </a>
        </div>
        <div className="text-[15px] leading-relaxed text-crema/85">
          <p>{SHOP.address}</p>
          <p className="mt-2"><a className="u-line inline-flex min-h-11 items-center" href={`tel:${SHOP.phone.replace(/\s/g, "")}`}>{SHOP.phone}</a></p>
          <p className="flex flex-wrap gap-x-5">
            <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="u-line inline-flex min-h-11 items-center">Instagram</a>
            <a href={SHOP.facebook} target="_blank" rel="noopener noreferrer" className="u-line inline-flex min-h-11 items-center">Facebook</a>
          </p>
        </div>
        <div className="text-[15px] text-crema/85">
          {[[d.hours_tsat, "10:00–14:00, 16:30–20:00"], [d.hours_sun, "10:00–14:00"], [d.hours_mon, d.closed]].map(([a, b]) => (
            <p key={a} className="flex justify-between gap-4 border-b border-crema/15 py-2 last:border-0"><span>{a}</span><span className="tabular-nums">{b}</span></p>
          ))}
        </div>
      </div>
      <div className="border-t border-crema/15">
        <p className="mx-auto max-w-[1400px] px-5 py-5 md:px-10 text-xs text-crema/70">
          © {new Date().getFullYear()} PoTiPa, {SHOP.tagline[locale]}, Blanes · <Link href={`/${locale}/tartas`} className="u-line">{d.nav_cakes}</Link> · <Link href={`/${locale}/tartas/crear`} className="u-line">{d.build_cta}</Link>
        </p>
      </div>
    </footer>
  );
}
