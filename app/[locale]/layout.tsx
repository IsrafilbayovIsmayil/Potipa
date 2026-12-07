import type { Metadata } from "next";
import "../globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { isLocale, locales, t } from "@/lib/i18n";
import { SITE } from "@/lib/seo";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = { metadataBase: new URL(SITE), icons: { icon: "/img/logo.png" } };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  // unknown first segment: render the shell in Spanish and let the page's notFound() show the 404 inside it
  const locale = isLocale(raw) ? raw : "es";
  return (
    <html lang={locale} className="overflow-x-clip">
      <body className="overflow-x-clip">
        <a href="#main" className="skip">{t(locale).skip}</a>
        <CartProvider>
          <Header locale={locale} />
          {children}
          <SiteFooter locale={locale} />
        </CartProvider>
      </body>
    </html>
  );
}
