import { TX, flavourTx, servesTx } from "./products.i18n";
import { LOCALE_TAG, type Locale } from "./i18n";
export type L = Record<Locale, string>;
type L2 = { es: string; ca: string };
export type Category = "tartas" | "bolleria" | "bodas";

export interface Option { id: string; label: L }
interface RawOption { id: string; label: L2 }
export interface Product {
  id: string;
  category: Category;
  name: L;
  desc: L;
  serves?: L;
  /** cents. null = price to be confirmed */
  priceCents: number | null;
  /** fixed = order goes straight in. custom = the cafe must confirm details/price. */
  kind: "fixed" | "custom";
  leadHours: number;
  image: string;
  flavours?: Option[];
  inscription?: boolean;
  designHint?: L;
}

interface RawProduct extends Omit<Product, "name" | "desc" | "serves" | "flavours" | "designHint"> {
  name: L2; desc: L2; serves?: L2; flavours?: RawOption[]; designHint?: L2;
}

const RAW: RawProduct[] = [
  {
    id: "red-velvet", category: "tartas", kind: "fixed", priceCents: 6000, leadHours: 48,
    name: { es: "Red Velvet", ca: "Red Velvet" },
    desc: { es: "Bizcocho red velvet con crema suave. Elige tu sabor favorito.", ca: "Bescuit red velvet amb crema suau. Tria el teu sabor preferit." },
    serves: { es: "6–8 personas", ca: "6–8 persones" },
    image: "/img/full/red-velvet.jpg", inscription: true,
    flavours: [
      { id: "frambuesa", label: { es: "Frambuesa", ca: "Gerds" } },
      { id: "fresa", label: { es: "Fresa", ca: "Maduixa" } },
      { id: "cereza", label: { es: "Cereza", ca: "Cirera" } },
    ],
  },
  {
    id: "medovik", category: "tartas", kind: "fixed", priceCents: 6000, leadHours: 48,
    name: { es: "Medovik", ca: "Medovik" },
    desc: { es: "Clásica tarta de miel en capas finas con crema.", ca: "Clàssica pastís de mel en capes fines amb crema." },
    serves: { es: "6–8 personas", ca: "6–8 persones" },
    image: "/img/full/medovik.jpg", inscription: true,
  },
  {
    id: "ferrero", category: "tartas", kind: "fixed", priceCents: 8000, leadHours: 48,
    name: { es: "Ferrero Rocher", ca: "Ferrero Rocher" },
    desc: { es: "Chocolate y avellana, al estilo Ferrero Rocher.", ca: "Xocolata i avellana, a l'estil Ferrero Rocher." },
    serves: { es: "10–12 personas", ca: "10–12 persones" },
    image: "/img/full/ferrero.jpg", inscription: true,
  },
  {
    id: "pistacho-frambuesa", category: "tartas", kind: "fixed", priceCents: 8000, leadHours: 48,
    name: { es: "Pistacho y frambuesa", ca: "Pistatxo i gerds" },
    desc: { es: "Pistacho natural y frambuesa real. Un equilibrio irresistible.", ca: "Pistatxo natural i gerds reals. Un equilibri irresistible." },
    serves: { es: "10–12 personas", ca: "10–12 persones" },
    image: "/img/full/pistacho.jpg", inscription: true,
  },
  {
    id: "tiramisu-grande", category: "tartas", kind: "fixed", priceCents: 8000, leadHours: 48,
    name: { es: "Tiramisú", ca: "Tiramisú" },
    desc: { es: "Nuestro tiramisú con bizcocho de soletilla, en caja para llevar.", ca: "El nostre tiramisú amb melindros, en caixa per emportar." },
    serves: { es: "10–12 personas", ca: "10–12 persones" },
    image: "/img/full/tiramisu-grande.jpg",
  },
  {
    id: "tiramisu-mini", category: "tartas", kind: "custom", priceCents: 5000, leadHours: 48,
    name: { es: "Tiramisú pequeño", ca: "Tiramisú petit" },
    desc: { es: "Versión para 5–6 personas. Precio entre 50 y 60 €, te confirmamos el importe.", ca: "Versió per a 5–6 persones. Preu entre 50 i 60 €, et confirmem l'import." },
    serves: { es: "5–6 personas", ca: "5–6 persones" },
    image: "/img/full/tiramisu-mini.jpg",
  },
  {
    id: "carrot-cake", category: "tartas", kind: "fixed", priceCents: 5000, leadHours: 48,
    name: { es: "Carrot Cake", ca: "Carrot Cake" },
    desc: { es: "Tarta de zanahoria especiada con crema suave.", ca: "Pastís de pastanaga especiat amb crema suau." },
    serves: { es: "5–6 personas", ca: "5–6 persones" },
    image: "/img/full/carrot.jpg", inscription: true,
  },
  {
    id: "red-velvet-mini", category: "tartas", kind: "fixed", priceCents: 2500, leadHours: 48,
    name: { es: "Red Velvet pequeña", ca: "Red Velvet petita" },
    desc: { es: "Red velvet en dos capas con crema. Frambuesa, fresa o cereza.", ca: "Red velvet en dues capes amb crema. Gerds, maduixa o cirera." },
    serves: { es: "2–4 personas", ca: "2–4 persones" },
    image: "/img/full/red-velvet-mini.jpg", inscription: true,
    flavours: [
      { id: "frambuesa", label: { es: "Frambuesa", ca: "Gerds" } },
      { id: "fresa", label: { es: "Fresa", ca: "Maduixa" } },
      { id: "cereza", label: { es: "Cereza", ca: "Cirera" } },
    ],
  },
  {
    id: "bomba", category: "tartas", kind: "custom", priceCents: 15000, leadHours: 96,
    name: { es: "Tarta Bomba", ca: "Pastís Bomba" },
    desc: { es: "Tarta temática con bomba de chocolate y figuras a tu elección.", ca: "Pastís temàtic amb bomba de xocolata i figures al teu gust." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/bomba.jpg", inscription: true,
    designHint: { es: "Cuéntanos el tema y el nombre.", ca: "Explica'ns el tema i el nom." },
  },
  {
    id: "arco-iris", category: "tartas", kind: "custom", priceCents: null, leadHours: 72,
    name: { es: "Tarta Arco Iris", ca: "Pastís Arc de Sant Martí" },
    desc: { es: "7 capas de bizcocho de colores, crema de vainilla y ganache de chocolate.", ca: "7 capes de bescuit de colors, crema de vainilla i ganache de xocolata." },
    image: "/img/arco-iris.jpg", inscription: true,
  },
  {
    id: "tarta-imagen", category: "tartas", kind: "custom", priceCents: 8000, leadHours: 72,
    name: { es: "Tarta con imagen", ca: "Pastís amb imatge" },
    desc: { es: "Tu foto o ilustración impresa sobre la tarta.", ca: "La teva foto o il·lustració impresa sobre el pastís." },
    serves: { es: "10–12 personas", ca: "10–12 persones" },
    image: "/img/full/tarta-imagen.jpg", inscription: true,
    designHint: { es: "Después te pediremos la imagen por WhatsApp.", ca: "Després et demanarem la imatge per WhatsApp." },
  },
  {
    id: "tarta-decorada", category: "tartas", kind: "custom", priceCents: 12000, leadHours: 72,
    name: { es: "Tarta con decoración", ca: "Pastís amb decoració" },
    desc: { es: "Decoración a tu gusto para ese momento especial.", ca: "Decoració al teu gust per a aquest moment especial." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/tarta-birthday.jpg", inscription: true,
    designHint: { es: "Cuéntanos tema, colores y texto.", ca: "Explica'ns tema, colors i text." },
  },
  {
    id: "tarta-personalizada", category: "tartas", kind: "custom", priceCents: 12000, leadHours: 72,
    name: { es: "Tarta personalizada con decoración", ca: "Pastís personalitzat amb decoració" },
    desc: { es: "Diseñada a medida: flores, nombres, colores… como la imaginas.", ca: "Dissenyat a mida: flors, noms, colors… com t'ho imagines." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/olivia.jpg", inscription: true,
    designHint: { es: "Cuéntanos tema, colores y texto.", ca: "Explica'ns tema, colors i text." },
  },
  {
    id: "pastel-ferrero", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Pastel Ferrero Rocher", ca: "Pastís Ferrero Rocher" },
    desc: { es: "Bizcocho de chocolate, trufa, crema de Nutella, capa crujiente y mousse de chocolate. 2,5 kg.", ca: "Bescuit de xocolata, trufa, crema de Nutella, capa cruixent i mousse de xocolata. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/pastel-ferrero.jpg", inscription: true,
  },
  {
    id: "delicia-pistacho", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Delicia de pistacho", ca: "Delícia de pistatxo" },
    desc: { es: "Bizcocho de pistacho, crema natural de pistacho, cheesecake de frambuesa, mermelada de frambuesa y capa crujiente. 2,5 kg.", ca: "Bescuit de pistatxo, crema natural de pistatxo, cheesecake de gerds, melmelada de gerds i capa cruixent. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/delicia-pistacho.jpg", inscription: true,
  },
  {
    id: "paraiso-tropical", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Paraíso tropical", ca: "Paradís tropical" },
    desc: { es: "Bizcocho de coco, crema de yogur, cheesecake de piña, capa crujiente y mermelada de frutas. 2,5 kg.", ca: "Bescuit de coco, crema de iogurt, cheesecake de pinya, capa cruixent i melmelada de fruites. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/paraiso-tropical.jpg", inscription: true,
  },
  {
    id: "sueno-frambuesa", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Sueño de frambuesa", ca: "Somni de gerds" },
    desc: { es: "Bizcocho de almendra, crema de frambuesa, mermelada de frambuesa, capa crujiente y cheesecake de frambuesa. 2,5 kg.", ca: "Bescuit d'ametlla, crema de gerds, melmelada de gerds, capa cruixent i cheesecake de gerds. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/sueno-frambuesa.jpg", inscription: true,
  },
  {
    id: "magia-arandano", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Magia de arándano", ca: "Màgia de nabiu" },
    desc: { es: "Bizcocho de almendra, crema de arándano, cheesecake de lavanda, capa crujiente de limón y mermelada de arándano. 2,5 kg.", ca: "Bescuit d'ametlla, crema de nabiu, cheesecake de lavanda, capa cruixent de llimona i melmelada de nabiu. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/magia-arandano.jpg", inscription: true,
  },
  {
    id: "gran-caramelo", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Gran caramelo", ca: "Gran caramel" },
    desc: { es: "Bizcocho cremoso, crema de nata, caramelo casero, capa crujiente, praliné de avellanas y mousse de avellanas. 2,5 kg.", ca: "Bescuit cremós, crema de nata, caramel casolà, capa cruixent, praliné d'avellanes i mousse d'avellanes. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/gran-caramelo.jpg", inscription: true,
  },
  {
    id: "besos-fresa-lima", category: "tartas", kind: "fixed", priceCents: 10000, leadHours: 48,
    name: { es: "Besos de fresa y lima", ca: "Petons de maduixa i llima" },
    desc: { es: "Bizcocho de vainilla, crema de lima con chocolate blanco, mermelada de fresa, capa crujiente y cheesecake de fresa. 2,5 kg.", ca: "Bescuit de vainilla, crema de llima amb xocolata blanca, melmelada de maduixa, capa cruixent i cheesecake de maduixa. 2,5 kg." },
    serves: { es: "15 personas", ca: "15 persones" },
    image: "/img/full/besos-fresa-lima.jpg", inscription: true,
  },
  {
    id: "cinnabon-canela", category: "bolleria", kind: "fixed", priceCents: 350, leadHours: 3,
    name: { es: "Cinnabon clásico con canela", ca: "Cinnabon clàssic amb canyella" },
    desc: { es: "El tamaño ideal para una persona.", ca: "La mida ideal per a una persona." },
    image: "/img/cinnabon-canela.jpg",
  },
  {
    id: "cinnabon-bosque", category: "bolleria", kind: "fixed", priceCents: 350, leadHours: 3,
    name: { es: "Cinnabon con frutas del bosque", ca: "Cinnabon amb fruits del bosc" },
    desc: { es: "El tamaño ideal para una persona.", ca: "La mida ideal per a una persona." },
    image: "/img/cinnabon-bosque.jpg",
  },
  {
    id: "boda-50", category: "bodas", kind: "custom", priceCents: 32500, leadHours: 336,
    name: { es: "Tarta de boda de dos pisos", ca: "Pastís de noces de dos pisos" },
    desc: { es: "Dos pisos con flores frescas.", ca: "Dos pisos amb flors fresques." },
    serves: { es: "50 personas", ca: "50 persones" },
    image: "/img/full/boda-50.jpg", inscription: false,
    designHint: { es: "Te contactaremos para afinar el diseño.", ca: "Et contactarem per afinar el disseny." },
  },
  {
    id: "boda-100", category: "bodas", kind: "custom", priceCents: 58000, leadHours: 336,
    name: { es: "Tarta de boda de tres pisos", ca: "Pastís de noces de tres pisos" },
    desc: { es: "Tres pisos de inspiración vintage, con flores de azúcar.", ca: "Tres pisos d'inspiració vintage, amb flors de sucre." },
    serves: { es: "100 personas", ca: "100 persones" },
    image: "/img/full/boda-100.jpg", inscription: false,
    designHint: { es: "Te contactaremos para afinar el diseño.", ca: "Et contactarem per afinar el disseny." },
  },
];

export const PRODUCTS: Product[] = RAW.map((r) => {
  const x = TX[r.id];
  const full = (es: L2, tx?: { en: string; ru: string; uk: string } | null): L => ({ ...es, en: tx?.en ?? es.es, ru: tx?.ru ?? es.es, uk: tx?.uk ?? es.es });
  return {
    ...r,
    name: full(r.name, x?.name),
    desc: full(r.desc, x?.desc),
    serves: r.serves ? full(r.serves, servesTx(r.serves.es)) : undefined,
    designHint: r.designHint ? full(r.designHint, x?.designHint) : undefined,
    flavours: r.flavours?.map((f) => ({ id: f.id, label: full(f.label, flavourTx(f.id)) })),
  };
});

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const eur = (cents: number, locale: Locale = "es") =>
  new Intl.NumberFormat(LOCALE_TAG[locale] ?? "es-ES", { style: "currency", currency: "EUR", currencyDisplay: "narrowSymbol", minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);
