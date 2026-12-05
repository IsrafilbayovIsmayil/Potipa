/** Real cakes, whole (crown, flowers and stand kept), cut out from the shop's own photos so they stand on the page with no box around them. */
export const CAKE_IMG: Record<string, { src: string; w: number; h: number }> = {
  "azul": { src: "/img/cake/azul.webp", w: 872, h: 1100 },
  "boda-blanca": { src: "/img/cake/boda-blanca.webp", w: 614, h: 1200 },
  "boda-100": { src: "/img/cake/boda-100.webp", w: 740, h: 967 },
  "boda-50": { src: "/img/cake/boda-50.webp", w: 631, h: 1038 },
  "bomba": { src: "/img/cake/bomba.webp", w: 684, h: 885 },
  "carrot": { src: "/img/cake/carrot.webp", w: 838, h: 664 },
  "ferrero": { src: "/img/cake/ferrero.webp", w: 833, h: 780 },
  "medovik": { src: "/img/cake/medovik.webp", w: 861, h: 660 },
  "olivia": { src: "/img/cake/olivia.webp", w: 842, h: 770 },
  "pistacho": { src: "/img/cake/pistacho.webp", w: 757, h: 692 },
  "red-velvet-mini": { src: "/img/cake/red-velvet-mini.webp", w: 834, h: 674 },
  "red-velvet": { src: "/img/cake/red-velvet.webp", w: 811, h: 740 },
  "tarta-birthday": { src: "/img/cake/tarta-birthday.webp", w: 708, h: 776 },
  "tarta-imagen": { src: "/img/cake/tarta-imagen.webp", w: 849, h: 810 },
  "tiramisu-grande": { src: "/img/cake/tiramisu-grande.webp", w: 944, h: 865 },
  "tiramisu-mini": { src: "/img/cake/tiramisu-mini.webp", w: 791, h: 810 },
  "besos-fresa-lima": { src: "/img/cake/besos-fresa-lima.webp", w: 758, h: 1200 },
  "gran-caramelo": { src: "/img/cake/gran-caramelo.webp", w: 805, h: 1200 },
  "magia-arandano": { src: "/img/cake/magia-arandano.webp", w: 768, h: 1200 },
  "paraiso-tropical": { src: "/img/cake/paraiso-tropical.webp", w: 752, h: 1200 },
  "pastel-ferrero": { src: "/img/cake/pastel-ferrero.webp", w: 762, h: 1200 },
  "pastel-pistacho": { src: "/img/cake/pastel-pistacho.webp", w: 796, h: 1200 },
  "sueno-frambuesa": { src: "/img/cake/sueno-frambuesa.webp", w: 773, h: 1200 },
  "real-boda-vintage": { src: "/img/real/boda-vintage.jpg", w: 1170, h: 1170 },
  "arco-iris": { src: "/img/arco-iris.jpg", w: 530, h: 810 },
};

/** Which cut-out belongs to which product (for the detail sheet and anywhere a product shows its cake). */
export const PRODUCT_CUT: Record<string, keyof typeof CAKE_IMG> = {
  "red-velvet": "red-velvet", medovik: "medovik", ferrero: "ferrero", "pistacho-frambuesa": "pistacho", "tiramisu-grande": "tiramisu-grande",
  "tiramisu-mini": "tiramisu-mini", "carrot-cake": "carrot", "red-velvet-mini": "red-velvet-mini", bomba: "bomba", "tarta-imagen": "tarta-imagen",
  "tarta-decorada": "tarta-birthday", "tarta-personalizada": "olivia", "boda-50": "boda-50", "boda-100": "boda-100",
  "pastel-ferrero": "pastel-ferrero", "delicia-pistacho": "pastel-pistacho", "paraiso-tropical": "paraiso-tropical", "sueno-frambuesa": "sueno-frambuesa", "magia-arandano": "magia-arandano", "gran-caramelo": "gran-caramelo", "besos-fresa-lima": "besos-fresa-lima",
};
