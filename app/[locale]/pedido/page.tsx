import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Checkout from "@/components/Checkout";
import { isLocale, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "es";
  const d = t(locale);
  return pageMeta(locale, "/pedido", `${d.cart} | PoTiPa Blanes`, d.cat_sub, { index: false });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Checkout locale={locale} />;
}
