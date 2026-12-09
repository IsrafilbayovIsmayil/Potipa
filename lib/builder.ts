/**
 * Cake builder options. Every flavour, layer, finish and decoration here is
 * one PoTiPa has actually made (taken from the shop's posters and photos).
 * Prices are "desde" per size only, from real prices on the site; the shop
 * confirms the final price after the enquiry.
 */
import type { Locale } from "./i18n";

export type L = Record<Locale, string>;
export interface Opt { id: string; label: L; color?: string }

export interface SizeOpt extends Opt { tiers: 1 | 2 | 3; h: number; w: number; fromCents: number | null; serves: L }
export const SIZES: SizeOpt[] = [
  { id: "s6", tiers: 1, w: 0.72, h: 0.78, fromCents: 5000, label: { es: "Pequeña", ca: "Petita", en: "Small", ru: "Маленький", uk: "Маленький" }, serves: { es: "5–6 personas", ca: "5–6 persones", en: "Serves 5–6", ru: "5–6 человек", uk: "5–6 осіб" } },
  { id: "s12", tiers: 1, w: 0.86, h: 0.86, fromCents: 6000, label: { es: "Mediana", ca: "Mitjana", en: "Medium", ru: "Средний", uk: "Середній" }, serves: { es: "10–12 personas", ca: "10–12 persones", en: "Serves 10–12", ru: "10–12 человек", uk: "10–12 осіб" } },
  { id: "s15", tiers: 1, w: 0.86, h: 1.12, fromCents: 10000, label: { es: "Alta, 2,5 kg", ca: "Alta, 2,5 kg", en: "Tall, 2.5 kg", ru: "Высокий, 2,5 кг", uk: "Високий, 2,5 кг" }, serves: { es: "15 personas", ca: "15 persones", en: "Serves 15", ru: "15 человек", uk: "15 осіб" } },
  { id: "t2", tiers: 2, w: 1, h: 0.82, fromCents: 32500, label: { es: "Dos pisos", ca: "Dos pisos", en: "Two tiers", ru: "Два яруса", uk: "Два яруси" }, serves: { es: "unas 50 personas", ca: "unes 50 persones", en: "Serves about 50", ru: "около 50 человек", uk: "близько 50 осіб" } },
  { id: "t3", tiers: 3, w: 1, h: 0.74, fromCents: 58000, label: { es: "Tres pisos", ca: "Tres pisos", en: "Three tiers", ru: "Три яруса", uk: "Три яруси" }, serves: { es: "unas 100 personas", ca: "unes 100 persones", en: "Serves about 100", ru: "около 100 человек", uk: "близько 100 осіб" } },
];

export const SPONGES: Opt[] = [
  { id: "vainilla", color: "#f1dca6", label: { es: "Vainilla", ca: "Vainilla", en: "Vanilla", ru: "Ванильный", uk: "Ванільний" } },
  { id: "chocolate", color: "#5b3626", label: { es: "Chocolate", ca: "Xocolata", en: "Chocolate", ru: "Шоколадный", uk: "Шоколадний" } },
  { id: "almendra", color: "#e8cf9a", label: { es: "Almendra", ca: "Ametlla", en: "Almond", ru: "Миндальный", uk: "Мигдальний" } },
  { id: "pistacho", color: "#b9bf6a", label: { es: "Pistacho", ca: "Pistatxo", en: "Pistachio", ru: "Фисташковый", uk: "Фісташковий" } },
  { id: "coco", color: "#f4ead4", label: { es: "Coco", ca: "Coco", en: "Coconut", ru: "Кокосовый", uk: "Кокосовий" } },
  { id: "cremoso", color: "#ecd3a0", label: { es: "Cremoso", ca: "Cremós", en: "Creamy", ru: "Сливочный", uk: "Вершковий" } },
  { id: "redvelvet", color: "#9e2b31", label: { es: "Red velvet", ca: "Red velvet", en: "Red velvet", ru: "Red velvet", uk: "Red velvet" } },
  { id: "zanahoria", color: "#c98a4b", label: { es: "Zanahoria", ca: "Pastanaga", en: "Carrot", ru: "Морковный", uk: "Морквяний" } },
];

export const CREAMS: Opt[] = [
  { id: "nata", color: "#fbf6ec", label: { es: "Crema de nata", ca: "Crema de nata", en: "Fresh cream", ru: "Крем на сливках", uk: "Крем на вершках" } },
  { id: "nutella", color: "#7a4a2e", label: { es: "Crema de Nutella", ca: "Crema de Nutella", en: "Nutella cream", ru: "Крем с Nutella", uk: "Крем з Nutella" } },
  { id: "pistacho", color: "#c3cf6c", label: { es: "Crema natural de pistacho", ca: "Crema natural de pistatxo", en: "Natural pistachio cream", ru: "Натуральный фисташковый крем", uk: "Натуральний фісташковий крем" } },
  { id: "frambuesa", color: "#ee7a9a", label: { es: "Crema de frambuesa", ca: "Crema de gerds", en: "Raspberry cream", ru: "Малиновый крем", uk: "Малиновий крем" } },
  { id: "arandano", color: "#a48ccd", label: { es: "Crema de arándano", ca: "Crema de nabiu", en: "Blueberry cream", ru: "Черничный крем", uk: "Чорничний крем" } },
  { id: "yogur", color: "#fbf8f0", label: { es: "Crema de yogur", ca: "Crema de iogurt", en: "Yoghurt cream", ru: "Йогуртовый крем", uk: "Йогуртовий крем" } },
  { id: "lima", color: "#e9efb8", label: { es: "Lima con chocolate blanco", ca: "Llima amb xocolata blanca", en: "Lime with white chocolate", ru: "Лайм с белым шоколадом", uk: "Лайм із білим шоколадом" } },
];

export const EXTRAS: Opt[] = [
  { id: "trufa", color: "#3e2418", label: { es: "Trufa", ca: "Trufa", en: "Truffle", ru: "Трюфель", uk: "Трюфель" } },
  { id: "crujiente", color: "#c79a5a", label: { es: "Capa crujiente", ca: "Capa cruixent", en: "Crunchy layer", ru: "Хрустящий слой", uk: "Хрусткий шар" } },
  { id: "crujiente-limon", color: "#e6c95c", label: { es: "Crujiente de limón", ca: "Cruixent de llimona", en: "Crunchy lemon layer", ru: "Хрустящий лимонный слой", uk: "Хрусткий лимонний шар" } },
  { id: "caramelo", color: "#b8732e", label: { es: "Caramelo casero", ca: "Caramel casolà", en: "Homemade caramel", ru: "Домашняя карамель", uk: "Домашня карамель" } },
  { id: "praline", color: "#9a6a3e", label: { es: "Praliné de avellanas", ca: "Praliné d'avellanes", en: "Hazelnut praline", ru: "Ореховое пралине", uk: "Горіхове праліне" } },
  { id: "mousse-choco", color: "#6b4030", label: { es: "Mousse de chocolate", ca: "Mousse de xocolata", en: "Chocolate mousse", ru: "Шоколадный мусс", uk: "Шоколадний мус" } },
  { id: "mousse-avellana", color: "#b98d62", label: { es: "Mousse de avellanas", ca: "Mousse d'avellanes", en: "Hazelnut mousse", ru: "Мусс из фундука", uk: "Мус із фундука" } },
  { id: "ch-frambuesa", color: "#f3a7b8", label: { es: "Cheesecake de frambuesa", ca: "Cheesecake de gerds", en: "Raspberry cheesecake", ru: "Малиновый чизкейк", uk: "Малиновий чизкейк" } },
  { id: "ch-fresa", color: "#f5b3b3", label: { es: "Cheesecake de fresa", ca: "Cheesecake de maduixa", en: "Strawberry cheesecake", ru: "Клубничный чизкейк", uk: "Полуничний чизкейк" } },
  { id: "ch-pina", color: "#f6e08a", label: { es: "Cheesecake de piña", ca: "Cheesecake de pinya", en: "Pineapple cheesecake", ru: "Ананасовый чизкейк", uk: "Ананасовий чизкейк" } },
  { id: "ch-lavanda", color: "#cdbfe3", label: { es: "Cheesecake de lavanda", ca: "Cheesecake de lavanda", en: "Lavender cheesecake", ru: "Лавандовый чизкейк", uk: "Лавандовий чизкейк" } },
  { id: "m-frambuesa", color: "#b8213f", label: { es: "Mermelada de frambuesa", ca: "Melmelada de gerds", en: "Raspberry jam", ru: "Малиновый джем", uk: "Малиновий джем" } },
  { id: "m-fresa", color: "#c92b3a", label: { es: "Mermelada de fresa", ca: "Melmelada de maduixa", en: "Strawberry jam", ru: "Клубничный джем", uk: "Полуничний джем" } },
  { id: "m-arandano", color: "#4b2e6b", label: { es: "Mermelada de arándano", ca: "Melmelada de nabiu", en: "Blueberry jam", ru: "Черничный джем", uk: "Чорничний джем" } },
  { id: "m-frutas", color: "#e0703a", label: { es: "Mermelada de frutas", ca: "Melmelada de fruites", en: "Fruit jam", ru: "Фруктовый джем", uk: "Фруктовий джем" } },
];
export const MAX_EXTRAS = 3;

/** Coating colours seen on PoTiPa cakes, plus a free picker in the UI. */
export const COLOURS: Opt[] = [
  { id: "blanco", color: "#f8f4ee", label: { es: "Blanco", ca: "Blanc", en: "White", ru: "Белый", uk: "Білий" } },
  { id: "rosa", color: "#ea4f8f", label: { es: "Rosa fucsia", ca: "Rosa fúcsia", en: "Fuchsia pink", ru: "Фуксия", uk: "Фуксія" } },
  { id: "salmon", color: "#e98f8c", label: { es: "Rosa salmón", ca: "Rosa salmó", en: "Salmon pink", ru: "Лососевый", uk: "Лососевий" } },
  { id: "pistacho", color: "#b6c733", label: { es: "Verde pistacho", ca: "Verd pistatxo", en: "Pistachio green", ru: "Фисташковый", uk: "Фісташковий" } },
  { id: "lila", color: "#9b87c9", label: { es: "Lila", ca: "Lila", en: "Lilac", ru: "Сиреневый", uk: "Бузковий" } },
  { id: "amarillo", color: "#f2d43a", label: { es: "Amarillo", ca: "Groc", en: "Yellow", ru: "Жёлтый", uk: "Жовтий" } },
  { id: "azul", color: "#8fb7de", label: { es: "Azul", ca: "Blau", en: "Blue", ru: "Голубой", uk: "Блакитний" } },
  { id: "chocolate", color: "#5a3424", label: { es: "Chocolate", ca: "Xocolata", en: "Chocolate", ru: "Шоколадный", uk: "Шоколадний" } },
];

export const FINISHES: Opt[] = [
  { id: "liso", label: { es: "Lisa", ca: "Llisa", en: "Smooth", ru: "Гладкое", uk: "Гладке" } },
  { id: "espatula", label: { es: "Texturizada con espátula", ca: "Texturada amb espàtula", en: "Spatula texture", ru: "Фактура шпателем", uk: "Фактура шпателем" } },
  { id: "coco", label: { es: "Coco rallado", ca: "Coco ratllat", en: "Grated coconut", ru: "Кокосовая стружка", uk: "Кокосова стружка" } },
  { id: "merengue", label: { es: "Merengue flameado", ca: "Merenga flamejada", en: "Torched meringue", ru: "Обжаренное безе", uk: "Обсмажене безе" } },
];

export const DRIPS: Opt[] = [
  { id: "none", label: { es: "Sin chorreado", ca: "Sense degoteig", en: "No drip", ru: "Без подтёков", uk: "Без патьоків" } },
  { id: "rosa", color: "#f07aa8", label: { es: "Rosa", ca: "Rosa", en: "Pink", ru: "Розовые", uk: "Рожеві" } },
  { id: "blanco", color: "#fbf7f0", label: { es: "Chocolate blanco", ca: "Xocolata blanca", en: "White chocolate", ru: "Белый шоколад", uk: "Білий шоколад" } },
  { id: "chocolate", color: "#4a2a1c", label: { es: "Chocolate", ca: "Xocolata", en: "Chocolate", ru: "Шоколад", uk: "Шоколад" } },
  { id: "caramelo", color: "#c27c34", label: { es: "Caramelo", ca: "Caramel", en: "Caramel", ru: "Карамель", uk: "Карамель" } },
  { id: "dorado", color: "#d4a93c", label: { es: "Dorado", ca: "Daurat", en: "Gold", ru: "Золотые", uk: "Золоті" } },
];

export const BORDERS: Opt[] = [
  { id: "none", label: { es: "Sin borde", ca: "Sense vora", en: "No border", ru: "Без бордюра", uk: "Без бордюру" } },
  { id: "rosetas", label: { es: "Rosetas de crema", ca: "Rosetes de crema", en: "Cream rosettes", ru: "Кремовые розетки", uk: "Кремові розетки" } },
  { id: "volantes", label: { es: "Volantes", ca: "Volants", en: "Ruffles", ru: "Рюши", uk: "Рюші" } },
  { id: "conchas", label: { es: "Borde de conchas", ca: "Vora de petxines", en: "Shell border", ru: "Ракушки из крема", uk: "Мушлі з крему" } },
];

export const TOPPINGS: Opt[] = [
  { id: "fresas", label: { es: "Fresas", ca: "Maduixes", en: "Strawberries", ru: "Клубника", uk: "Полуниця" } },
  { id: "frambuesas", label: { es: "Frambuesas", ca: "Gerds", en: "Raspberries", ru: "Малина", uk: "Малина" } },
  { id: "arandanos", label: { es: "Arándanos", ca: "Nabius", en: "Blueberries", ru: "Черника", uk: "Чорниця" } },
  { id: "moras", label: { es: "Moras de gominola", ca: "Mores de goma", en: "Jelly berries", ru: "Мармеладные ягоды", uk: "Мармеладні ягоди" } },
  { id: "bombones", label: { es: "Bombones dorados", ca: "Bombons daurats", en: "Gold chocolates", ru: "Золотые конфеты", uk: "Золоті цукерки" } },
  { id: "bolas-coco", label: { es: "Bolitas de coco", ca: "Boletes de coco", en: "Coconut truffles", ru: "Кокосовые шарики", uk: "Кокосові кульки" } },
];

export const EXTRAS_DECOR: Opt[] = [
  { id: "corazones", label: { es: "Corazones grabados", ca: "Cors gravats", en: "Embossed hearts", ru: "Сердечки на боку", uk: "Сердечка збоку" } },
  { id: "lazos", label: { es: "Lazos", ca: "Llaços", en: "Ribbon bows", ru: "Банты", uk: "Банти" } },
  { id: "flores", label: { es: "Flores", ca: "Flors", en: "Flowers", ru: "Цветы", uk: "Квіти" } },
  { id: "encaje", label: { es: "Encaje", ca: "Puntes", en: "Lace", ru: "Кружево", uk: "Мереживо" } },
  { id: "foto", label: { es: "Foto comestible", ca: "Foto comestible", en: "Edible photo print", ru: "Съедобное фото", uk: "Їстівне фото" } },
  { id: "topper", label: { es: "Topper con nombre", ca: "Topper amb nom", en: "Name topper", ru: "Топпер с именем", uk: "Топер з ім'ям" } },
  { id: "velas", label: { es: "Velas", ca: "Espelmes", en: "Candles", ru: "Свечи", uk: "Свічки" } },
];

export interface Design {
  size: string; sponge: string; cream: string; extras: string[];
  colour: string; finish: string; drip: string; borderTop: string; borderBottom: string;
  toppings: string[]; decor: string[]; text: string; topperText: string;
}
export const DEFAULT_DESIGN: Design = {
  size: "s15", sponge: "almendra", cream: "frambuesa", extras: ["ch-frambuesa", "m-frambuesa"],
  colour: "#ea4f8f", finish: "liso", drip: "rosa", borderTop: "rosetas", borderBottom: "none",
  toppings: ["frambuesas"], decor: [], text: "", topperText: "",
};

const find = (list: Opt[], id: string) => list.find((o) => o.id === id);
export const optColor = (list: Opt[], id: string) => find(list, id)?.color;
export const colourName = (hex: string, loc: Locale) => find(COLOURS, COLOURS.find((c) => c.color === hex)?.id ?? "")?.label[loc] ?? hex;

/** Validate and normalise a design coming from the client. Unknown ids are dropped. */
export function cleanDesign(raw: unknown): Design | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const one = (list: Opt[], v: unknown, d: string) => (typeof v === "string" && find(list, v) ? v : d);
  const many = (list: Opt[], v: unknown, max: number) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && !!find(list, x)))].slice(0, max) : []);
  const s = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const colour = typeof r.colour === "string" && /^#[0-9a-f]{6}$/i.test(r.colour) ? r.colour.toLowerCase() : DEFAULT_DESIGN.colour;
  return {
    size: one(SIZES, r.size, "s15"), sponge: one(SPONGES, r.sponge, "vainilla"), cream: one(CREAMS, r.cream, "nata"),
    extras: many(EXTRAS, r.extras, MAX_EXTRAS), colour, finish: one(FINISHES, r.finish, "liso"), drip: one(DRIPS, r.drip, "none"),
    borderTop: one(BORDERS, r.borderTop, "none"), borderBottom: one(BORDERS, r.borderBottom, "none"),
    toppings: many(TOPPINGS, r.toppings, 3), decor: many(EXTRAS_DECOR, r.decor, 7), text: s(r.text, 40), topperText: s(r.topperText, 24),
  };
}

/** Human summary used in the admin and in push notifications. */
export function describe(d: Design, loc: Locale): { k: string; v: string }[] {
  const lab = (list: Opt[], id: string) => find(list, id)?.label[loc] ?? id;
  const size = SIZES.find((s) => s.id === d.size)!;
  const H = BUILDER_T[loc];
  const rows = [
    { k: H.s_size, v: `${size.label[loc]} · ${size.serves[loc]}` },
    { k: H.s_sponge, v: lab(SPONGES, d.sponge) },
    { k: H.s_cream, v: lab(CREAMS, d.cream) },
    { k: H.s_extras, v: d.extras.map((x) => lab(EXTRAS, x)).join(", ") },
    { k: H.s_colour, v: d.finish === "merengue" ? lab(FINISHES, d.finish) : `${colourName(d.colour, loc)} · ${lab(FINISHES, d.finish)}` },
    { k: H.s_drip, v: d.drip === "none" ? "" : lab(DRIPS, d.drip) },
    { k: H.s_border_top, v: d.borderTop === "none" ? "" : lab(BORDERS, d.borderTop) },
    { k: H.s_border_bottom, v: d.borderBottom === "none" ? "" : lab(BORDERS, d.borderBottom) },
    { k: H.s_toppings, v: d.toppings.map((x) => lab(TOPPINGS, x)).join(", ") },
    { k: H.s_decor, v: d.decor.map((x) => lab(EXTRAS_DECOR, x)).join(", ") },
    { k: H.s_text, v: d.text },
    { k: H.s_topper, v: d.decor.includes("topper") ? d.topperText : "" },
  ];
  return rows.filter((r) => r.v);
}

export const BUILDER_T: Record<Locale, Record<string, string>> = {
  es: {
    g_layers: "Capas", g_mousse: "Mousses", g_cheese: "Cheesecakes", g_jam: "Mermeladas", limit_note: "Máximo 3. Quita una para elegir otra.", summary: "Tu tarta", edit: "Cambiar", wa_send: "Enviar por WhatsApp", or_web: "O envíalo desde aquí y te contactamos", wedding_link: "¿Es para una boda? Pide presupuesto", wa_intro: "Hola, he diseñado una tarta en vuestra web:", 
    photos_wa: "Mándanos tus fotos de ejemplo por WhatsApp.", photos_wa_cta: "Enviar fotos por WhatsApp", photos_wa_msg: "Hola, acabo de diseñar una tarta en la web. Os mando fotos de ejemplo:", title: "Diseña tu tarta", sub: "Elige tamaño, sabores y decoración. Te llamamos para confirmar los detalles y el precio.",
    s_size: "Tamaño", s_sponge: "Bizcocho", s_cream: "Crema", s_extras: "Capas extra", s_extras_hint: "Hasta 3",
    s_colour: "Color", s_finish: "Acabado", s_drip: "Chorreado", s_border_top: "Borde superior", s_border_bottom: "Borde inferior",
    s_toppings: "Encima", s_toppings_hint: "Hasta 3", s_decor: "Detalles", s_text: "Texto en la tarta", s_text_ph: "Ej.: Felicidades Alexa",
    s_topper: "Nombre del topper", s_topper_ph: "Ej.: Lucía 30",
    st_size: "Tamaño", st_inside: "Relleno", st_outside: "Cobertura", st_decor: "Decoración", st_send: "Enviar",
    v_out: "Por fuera", v_in: "Por dentro", custom: "Otro color",
    from: "Desde", price_note: "Precio orientativo. Te confirmamos el precio final según el diseño.", price_quote: "Precio según diseño",
    photos: "Fotos de ejemplo", photos_hint: "Sube hasta 4 fotos de tartas que te gusten.", photos_add: "Añadir fotos", photos_up: "Subiendo…", photos_err: "No se pudo subir la foto.",
    date: "Fecha de recogida", name: "Tu nombre", phone: "Teléfono o WhatsApp", msg: "Algo más que debamos saber", msg_ph: "Alergias, colores, una idea…",
    send: "Enviar mi diseño", sending: "Enviando…", ok_t: "¡Diseño recibido!", ok_d: "Te llamamos o escribimos por WhatsApp para confirmar los detalles y el precio.",
    err: "No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.", next: "Siguiente", back: "Atrás", again: "Diseñar otra",
    cta_home: "Diseña tu tarta", cta_home_sub: "Elige sabores, colores y decoración, y mándanos tu idea.",
  },
  ca: {
    g_layers: "Capes", g_mousse: "Mousses", g_cheese: "Cheesecakes", g_jam: "Melmelades", limit_note: "Màxim 3. Treu-ne una per triar-ne una altra.", summary: "El teu pastís", edit: "Canviar", wa_send: "Enviar per WhatsApp", or_web: "O envia'l des d'aquí i et contactem", wedding_link: "És per a un casament? Demana pressupost", wa_intro: "Hola, he dissenyat un pastís al vostre web:", 
    photos_wa: "Envia'ns les fotos d'exemple per WhatsApp.", photos_wa_cta: "Enviar fotos per WhatsApp", photos_wa_msg: "Hola, acabo de dissenyar un pastís a la web. Us envio fotos d'exemple:", title: "Dissenya el teu pastís", sub: "Tria mida, sabors i decoració. Et truquem per confirmar els detalls i el preu.",
    s_size: "Mida", s_sponge: "Pa de pessic", s_cream: "Crema", s_extras: "Capes extra", s_extras_hint: "Fins a 3",
    s_colour: "Color", s_finish: "Acabat", s_drip: "Degoteig", s_border_top: "Vora superior", s_border_bottom: "Vora inferior",
    s_toppings: "A sobre", s_toppings_hint: "Fins a 3", s_decor: "Detalls", s_text: "Text al pastís", s_text_ph: "Ex.: Felicitats Alexa",
    s_topper: "Nom del topper", s_topper_ph: "Ex.: Lucía 30",
    st_size: "Mida", st_inside: "Farciment", st_outside: "Cobertura", st_decor: "Decoració", st_send: "Enviar",
    v_out: "Per fora", v_in: "Per dins", custom: "Un altre color",
    from: "Des de", price_note: "Preu orientatiu. Et confirmem el preu final segons el disseny.", price_quote: "Preu segons disseny",
    photos: "Fotos d'exemple", photos_hint: "Puja fins a 4 fotos de pastissos que t'agradin.", photos_add: "Afegir fotos", photos_up: "Pujant…", photos_err: "No s'ha pogut pujar la foto.",
    date: "Data de recollida", name: "El teu nom", phone: "Telèfon o WhatsApp", msg: "Alguna cosa més que hàgim de saber", msg_ph: "Al·lèrgies, colors, una idea…",
    send: "Enviar el meu disseny", sending: "Enviant…", ok_t: "Disseny rebut!", ok_d: "Et truquem o t'escrivim per WhatsApp per confirmar els detalls i el preu.",
    err: "No s'ha pogut enviar. Torna-ho a provar o escriu-nos per WhatsApp.", next: "Següent", back: "Enrere", again: "Dissenyar-ne un altre",
    cta_home: "Dissenya el teu pastís", cta_home_sub: "Tria sabors, colors i decoració, i envia'ns la teva idea.",
  },
  en: {
    g_layers: "Layers", g_mousse: "Mousses", g_cheese: "Cheesecakes", g_jam: "Jams", limit_note: "Up to 3. Remove one to pick another.", summary: "Your cake", edit: "Change", wa_send: "Send on WhatsApp", or_web: "Or send it from here and we will contact you", wedding_link: "Is it for a wedding? Ask for a quote", wa_intro: "Hi, I designed a cake on your website:", 
    photos_wa: "Send us your example photos on WhatsApp.", photos_wa_cta: "Send photos on WhatsApp", photos_wa_msg: "Hi, I just designed a cake on your website. Here are some example photos:", title: "Design your cake", sub: "Choose the size, flavours and decoration. We'll call you to confirm the details and the price.",
    s_size: "Size", s_sponge: "Sponge", s_cream: "Cream", s_extras: "Extra fillings", s_extras_hint: "Up to 3",
    s_colour: "Colour", s_finish: "Finish", s_drip: "Drip", s_border_top: "Top border", s_border_bottom: "Bottom border",
    s_toppings: "On top", s_toppings_hint: "Up to 3", s_decor: "Details", s_text: "Writing on the cake", s_text_ph: "e.g. Happy birthday Alexa",
    s_topper: "Topper name", s_topper_ph: "e.g. Lucía 30",
    st_size: "Size", st_inside: "Filling", st_outside: "Frosting", st_decor: "Decoration", st_send: "Send",
    v_out: "Outside", v_in: "Cross-section", custom: "Other colour",
    from: "From", price_note: "Guide price. We'll confirm the final price for your design.", price_quote: "Price depends on design",
    photos: "Example photos", photos_hint: "Upload up to 4 photos of cakes you like.", photos_add: "Add photos", photos_up: "Uploading…", photos_err: "Couldn't upload the photo.",
    date: "Collection date", name: "Your name", phone: "Phone or WhatsApp", msg: "Anything else we should know", msg_ph: "Allergies, colours, an idea…",
    send: "Send my design", sending: "Sending…", ok_t: "Design received!", ok_d: "We'll call or message you on WhatsApp to confirm the details and the price.",
    err: "Couldn't send it. Please try again or message us on WhatsApp.", next: "Next", back: "Back", again: "Design another",
    cta_home: "Design your cake", cta_home_sub: "Pick flavours, colours and decoration, and send us your idea.",
  },
  ru: {
    g_layers: "Слои", g_mousse: "Муссы", g_cheese: "Чизкейки", g_jam: "Джемы", limit_note: "Не больше 3. Уберите один вариант, чтобы выбрать другой.", summary: "Ваш торт", edit: "Изменить", wa_send: "Отправить в WhatsApp", or_web: "Или отправьте отсюда, и мы свяжемся с вами", wedding_link: "Это на свадьбу? Узнайте цену", wa_intro: "Здравствуйте, я собрал(а) торт на вашем сайте:", 
    photos_wa: "Пришлите фото-примеры в WhatsApp.", photos_wa_cta: "Отправить фото в WhatsApp", photos_wa_msg: "Здравствуйте, я собрал(а) торт на сайте. Отправляю фото-примеры:", title: "Соберите свой торт", sub: "Выберите размер, вкус и декор. Мы перезвоним, чтобы уточнить детали и цену.",
    s_size: "Размер", s_sponge: "Бисквит", s_cream: "Крем", s_extras: "Прослойки", s_extras_hint: "До 3",
    s_colour: "Цвет", s_finish: "Отделка", s_drip: "Подтёки (дрип)", s_border_top: "Верхний бордюр", s_border_bottom: "Нижний бордюр",
    s_toppings: "Украшение сверху", s_toppings_hint: "До 3", s_decor: "Детали", s_text: "Надпись на торте", s_text_ph: "Например: С днём рождения, Алекса",
    s_topper: "Имя на топпере", s_topper_ph: "Например: Люся 30",
    st_size: "Размер", st_inside: "Начинка", st_outside: "Покрытие", st_decor: "Декор", st_send: "Отправить",
    v_out: "Снаружи", v_in: "В разрезе", custom: "Свой цвет",
    from: "От", price_note: "Ориентировочная цена. Точную стоимость назовём после того, как посмотрим дизайн.", price_quote: "Цена по дизайну",
    photos: "Фото-примеры", photos_hint: "Загрузите до 4 фото тортов, которые вам нравятся.", photos_add: "Добавить фото", photos_up: "Загружаем…", photos_err: "Не удалось загрузить фото.",
    date: "Дата, когда заберёте", name: "Ваше имя", phone: "Телефон или WhatsApp", msg: "Что ещё нам важно знать", msg_ph: "Аллергии, цвета, идея…",
    send: "Отправить мой дизайн", sending: "Отправляем…", ok_t: "Дизайн получен!", ok_d: "Мы перезвоним или напишем в WhatsApp, чтобы уточнить детали и цену.",
    err: "Не получилось отправить. Попробуйте ещё раз или напишите нам в WhatsApp.", next: "Дальше", back: "Назад", again: "Собрать ещё один",
    cta_home: "Соберите свой торт", cta_home_sub: "Выберите вкус, цвет и декор и пришлите нам свою идею.",
  },
  uk: {
    g_layers: "Шари", g_mousse: "Муси", g_cheese: "Чизкейки", g_jam: "Джеми", limit_note: "Не більше 3. Приберіть один варіант, щоб обрати інший.", summary: "Ваш торт", edit: "Змінити", wa_send: "Надіслати у WhatsApp", or_web: "Або надішліть звідси, і ми зв'яжемося з вами", wedding_link: "Це на весілля? Дізнайтеся ціну", wa_intro: "Вітаю, я зібрав(ла) торт на вашому сайті:", 
    photos_wa: "Надішліть фото-приклади у WhatsApp.", photos_wa_cta: "Надіслати фото у WhatsApp", photos_wa_msg: "Вітаю, я зібрав(ла) торт на сайті. Надсилаю фото-приклади:", title: "Зберіть свій торт", sub: "Оберіть розмір, смак і декор. Ми зателефонуємо, щоб уточнити деталі й ціну.",
    s_size: "Розмір", s_sponge: "Бісквіт", s_cream: "Крем", s_extras: "Прошарки", s_extras_hint: "До 3",
    s_colour: "Колір", s_finish: "Оздоблення", s_drip: "Патьоки (дрип)", s_border_top: "Верхній бордюр", s_border_bottom: "Нижній бордюр",
    s_toppings: "Прикраса зверху", s_toppings_hint: "До 3", s_decor: "Деталі", s_text: "Напис на торті", s_text_ph: "Наприклад: З днем народження, Алекса",
    s_topper: "Ім'я на топері", s_topper_ph: "Наприклад: Люся 30",
    st_size: "Розмір", st_inside: "Начинка", st_outside: "Покриття", st_decor: "Декор", st_send: "Надіслати",
    v_out: "Ззовні", v_in: "У розрізі", custom: "Свій колір",
    from: "Від", price_note: "Орієнтовна ціна. Точну вартість назвемо, коли подивимося дизайн.", price_quote: "Ціна за дизайном",
    photos: "Фото-приклади", photos_hint: "Завантажте до 4 фото тортів, які вам подобаються.", photos_add: "Додати фото", photos_up: "Завантажуємо…", photos_err: "Не вдалося завантажити фото.",
    date: "Дата, коли заберете", name: "Ваше ім'я", phone: "Телефон або WhatsApp", msg: "Що ще нам важливо знати", msg_ph: "Алергії, кольори, ідея…",
    send: "Надіслати мій дизайн", sending: "Надсилаємо…", ok_t: "Дизайн отримано!", ok_d: "Ми зателефонуємо або напишемо у WhatsApp, щоб уточнити деталі й ціну.",
    err: "Не вдалося надіслати. Спробуйте ще раз або напишіть нам у WhatsApp.", next: "Далі", back: "Назад", again: "Зібрати ще один",
    cta_home: "Зберіть свій торт", cta_home_sub: "Оберіть смак, колір і декор і надішліть нам свою ідею.",
  },
};
