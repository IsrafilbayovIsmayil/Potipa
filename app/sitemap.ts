import type { MetadataRoute } from "next";
import { locales, LOCALE_TAG } from "@/lib/i18n";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tartas", "/tartas/crear"].flatMap((path) =>
    locales.map((l) => ({
      url: `${SITE}/${l}${path}`,
      changeFrequency: "weekly" as const,
      priority: path ? 0.8 : 1,
      alternates: { languages: Object.fromEntries(locales.map((x) => [LOCALE_TAG[x], `${SITE}/${x}${path}`])) },
    })));
}
