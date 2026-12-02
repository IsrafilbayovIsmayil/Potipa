import type { Metadata } from "next";
import { locales, type Locale, LOCALE_TAG } from "./i18n";
import { SHOP } from "./shop";

export const SITE = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Per-page metadata: unique title, canonical, hreflang for every locale, Open Graph and Twitter card. */
export function pageMeta(locale: Locale, path: string, title: string, description: string, opts: { index?: boolean } = {}): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [LOCALE_TAG[l], `/${l}${path}`]));
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages: { ...languages, "x-default": `/es${path}` } },
    openGraph: {
      type: "website", siteName: SHOP.name, title, description, url: `/${locale}${path}`, locale: LOCALE_TAG[locale].replace("-", "_"),
      images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: SHOP.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/img/og.jpg"] },
    robots: opts.index === false ? { index: false, follow: true } : undefined,
    icons: { icon: "/img/logo.png" },
  };
}

export function bakeryJsonLd(locale: Locale, description: string) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const hh = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  return {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: SHOP.name,
    description,
    url: `${SITE}/${locale}`,
    image: `${SITE}/img/og.jpg`,
    logo: `${SITE}/img/logo.png`,
    telephone: SHOP.phone.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", streetAddress: "Rambla de Joaquim Ruyra, 3", postalCode: "17300", addressLocality: "Blanes", addressRegion: "Girona", addressCountry: "ES" },
    sameAs: [SHOP.instagram, SHOP.facebook],
    openingHoursSpecification: Object.entries(SHOP.hours).flatMap(([d, ranges]) =>
      ranges.map(([a, b]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days[+d], opens: hh(a), closes: hh(b) }))),
  };
}
