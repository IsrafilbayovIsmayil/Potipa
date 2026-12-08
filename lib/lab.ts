import type { Locale } from "./i18n";
/**
 * Shared, real data for the design mock-ups under /[locale]/lab.
 * Everything here comes from lib/products.ts (the shop's own posters and prices).
 */
import { CAKE_IMG, PRODUCT_CUT } from "./cakes";
import { PRODUCTS, eur, productById, type Product } from "./products";

export type LabCake = { p: Product; img: { src: string; w: number; h: number }; price: string };

const withImg = (ids: string[]): LabCake[] =>
  ids.map((id) => productById(id)).filter((p): p is Product => !!p && !!PRODUCT_CUT[p.id]).map((p) => ({
    p, img: CAKE_IMG[PRODUCT_CUT[p.id]], price: p.priceCents == null ? "" : eur(p.priceCents, "es"),
  }));

/** The tall 2.5 kg line: five layers, 15 people, 100 €. */
export const TALL = withImg(["sueno-frambuesa", "delicia-pistacho", "magia-arandano", "paraiso-tropical", "pastel-ferrero", "besos-fresa-lima", "gran-caramelo"]);
/** Everyday cakes from the shop window. */
export const HOUSE = withImg(["red-velvet", "medovik", "ferrero", "pistacho-frambuesa", "carrot-cake", "tiramisu-grande"]);
export const WEDDING = withImg(["boda-50", "boda-100"]);
export const ALL_FIXED = PRODUCTS.filter((p) => p.category === "tartas" && p.priceCents != null && PRODUCT_CUT[p.id]);

/** Split a poster description ("Bizcocho de almendra, crema de frambuesa, ... 2,5 kg.") into its layers. */
export function layersOf(p: Product, locale: Locale = "es"): string[] {
  const txt = p.desc[locale].replace(/\s*\d+[,.]?\d*\s*(kg|кг)\.?\s*$/i, "").replace(/\.$/, "");
  return txt.split(/,\s*|\s+(?:y|i|and|и)\s+/).map((s) => s.trim()).filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1));
}

/** A believable colour for each layer, from what the layer is made of. */
export function layerColour(name: string): string {
  const n = name.toLowerCase();
  const rules: [RegExp, string][] = [
    [/trufa/, "#3e2418"], [/mousse de chocolate|bizcocho de chocolate/, "#5b3626"], [/nutella/, "#7a4a2e"],
    [/mermelada de frambuesa/, "#b8213f"], [/mermelada de fresa/, "#c92b3a"], [/mermelada de arándano/, "#4b2e6b"], [/mermelada de frutas/, "#e0703a"],
    [/cheesecake de frambuesa/, "#f3a7b8"], [/cheesecake de fresa/, "#f5b3b3"], [/cheesecake de piña/, "#f6e08a"], [/cheesecake de lavanda/, "#cdbfe3"],
    [/crema de frambuesa/, "#ee7a9a"], [/crema de arándano/, "#a48ccd"], [/lima/, "#e4ecb0"], [/crema.*pistacho/, "#c3cf6c"], [/yogur/, "#fbf8f0"], [/nata/, "#fbf6ec"],
    [/crujiente de limón/, "#e6c95c"], [/crujiente/, "#c79a5a"], [/caramelo/, "#b8732e"], [/praliné/, "#9a6a3e"], [/mousse de avellanas/, "#b98d62"],
    [/bizcocho de pistacho/, "#b9bf6a"], [/bizcocho de coco/, "#f4ead4"], [/bizcocho de almendra/, "#e8cf9a"], [/bizcocho de vainilla/, "#f1dca6"], [/bizcocho cremoso/, "#ecd3a0"], [/bizcocho/, "#ecd3a0"],
  ];
  return rules.find(([r]) => r.test(n))?.[1] ?? "#e9dcc7";
}

export const HOURS: [string, string][] = [["Martes a sábado", "10:00–14:00 · 16:30–20:00"], ["Domingo", "10:00–14:00"], ["Lunes", "Cerrado"]];

/** The mock-ups bring their own header and footer. */
export const HIDE_SITE_CHROME = "[data-site-chrome]{display:none!important}";
