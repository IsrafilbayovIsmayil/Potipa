/** English, Russian and Ukrainian texts for each product (es/ca live next to the product in products.ts). */
type T = { en: string; ru: string; uk: string };
export interface Tx { name: T; desc: T; designHint?: T }

const FL: Record<string, T> = {
  frambuesa: { en: "Raspberry", ru: "Малина", uk: "Малина" },
  fresa: { en: "Strawberry", ru: "Клубника", uk: "Полуниця" },
  cereza: { en: "Cherry", ru: "Вишня", uk: "Вишня" },
};
export const flavourTx = (id: string): T => FL[id] ?? { en: id, ru: id, uk: id };

const HINT_THEME: T = { en: "Tell us the theme and the name.", ru: "Напишите тему и имя.", uk: "Напишіть тему та ім'я." };
const HINT_THEME_COLORS: T = { en: "Tell us the theme, colours and text.", ru: "Напишите тему, цвета и надпись.", uk: "Напишіть тему, кольори й напис." };
const HINT_WED: T = { en: "We'll contact you to fine-tune the design.", ru: "Мы свяжемся с вами и вместе доработаем дизайн.", uk: "Ми зв'яжемося з вами й разом доопрацюємо дизайн." };

export const TX: Record<string, Tx> = {
  "red-velvet": { name: { en: "Red Velvet", ru: "Красный бархат", uk: "Червоний оксамит" }, desc: { en: "Red velvet sponge with soft cream. Choose your favourite flavour.", ru: "Нежный бисквит «красный бархат» с воздушным кремом. Вкус выбираете вы.", uk: "Ніжний бісквіт «червоний оксамит» з повітряним кремом. Смак обираєте ви." } },
  "medovik": { name: { en: "Medovik", ru: "Медовик", uk: "Медівник" }, desc: { en: "Classic honey cake in thin layers with cream.", ru: "Классический медовик из тонких медовых коржей с кремом.", uk: "Класичний медівник із тонких медових коржів із кремом." } },
  "ferrero": { name: { en: "Ferrero Rocher", ru: "Ферреро Роше", uk: "Ферреро Роше" }, desc: { en: "Chocolate and hazelnut, Ferrero Rocher style.", ru: "Шоколад и фундук, как в конфетах Ferrero Rocher.", uk: "Шоколад і фундук, як у цукерках Ferrero Rocher." } },
  "pistacho-frambuesa": { name: { en: "Pistachio & raspberry", ru: "Фисташка и малина", uk: "Фісташка й малина" }, desc: { en: "Natural pistachio and real raspberry. An irresistible balance.", ru: "Натуральная фисташка и настоящая малина. Сочетание, от которого трудно оторваться.", uk: "Натуральна фісташка й справжня малина. Поєднання, від якого важко відірватися." } },
  "tiramisu-grande": { name: { en: "Tiramisu", ru: "Тирамису", uk: "Тірамісу" }, desc: { en: "Our tiramisu with ladyfinger sponge, in a take-away box.", ru: "Наше тирамису с печеньем савоярди. Отдаём в коробке, удобно нести домой.", uk: "Наше тірамісу з печивом савоярді. Віддаємо в коробці, зручно нести додому." } },
  "tiramisu-mini": { name: { en: "Small tiramisu", ru: "Тирамису малый", uk: "Тірамісу мале" }, desc: { en: "Version for 5–6 people. Price between €50 and €60, we'll confirm the amount.", ru: "Вариант на 5–6 человек. Цена 50–60 €, точную сумму подтвердим.", uk: "Варіант на 5–6 осіб. Ціна 50–60 €, точну суму підтвердимо." } },
  "carrot-cake": { name: { en: "Carrot Cake", ru: "Морковный торт", uk: "Морквяний торт" }, desc: { en: "Spiced carrot cake with soft cream.", ru: "Морковный торт с пряностями и нежным кремом.", uk: "Морквяний торт із прянощами й ніжним кремом." } },
  "red-velvet-mini": { name: { en: "Small Red Velvet", ru: "Красный бархат малый", uk: "Червоний оксамит малий" }, desc: { en: "Two-layer red velvet with cream. Raspberry, strawberry or cherry.", ru: "Двухслойный «красный бархат» с кремом. На выбор малина, клубника или вишня.", uk: "Двошаровий «червоний оксамит» із кремом. На вибір малина, полуниця або вишня." } },
  "bomba": { name: { en: "Bomb cake", ru: "Торт «Бомба»", uk: "Торт «Бомба»" }, desc: { en: "Themed cake with a chocolate bomb and figures of your choice.", ru: "Тематический торт с шоколадной «бомбой» и фигурками на ваш выбор.", uk: "Тематичний торт із шоколадною «бомбою» та фігурками на ваш вибір." }, designHint: HINT_THEME },
  "arco-iris": { name: { en: "Rainbow cake", ru: "Радужный торт", uk: "Райдужний торт" }, desc: { en: "7 layers of coloured sponge, vanilla cream and chocolate ganache.", ru: "7 цветных коржей, ванильный крем и шоколадный ганаш.", uk: "7 кольорових коржів, ванільний крем і шоколадний ганаш." } },
  "tarta-imagen": { name: { en: "Cake with a picture", ru: "Торт с изображением", uk: "Торт із зображенням" }, desc: { en: "Your photo or illustration printed on the cake.", ru: "Ваше фото или рисунок прямо на торте.", uk: "Ваше фото або малюнок просто на торті." }, designHint: { en: "We'll ask you for the image on WhatsApp afterwards.", ru: "Картинку попросим прислать в WhatsApp после заказа.", uk: "Картинку попросимо надіслати у WhatsApp після замовлення." } },
  "tarta-decorada": { name: { en: "Decorated cake", ru: "Торт с декором", uk: "Торт із декором" }, desc: { en: "Decoration to your taste for that special moment.", ru: "Оформим по вашему вкусу, под ваш особенный повод.", uk: "Оформимо на ваш смак, під вашу особливу подію." }, designHint: HINT_THEME_COLORS },
  "tarta-personalizada": { name: { en: "Custom decorated cake", ru: "Торт на заказ с декором", uk: "Торт на замовлення з декором" }, desc: { en: "Made to measure: flowers, names, colours… just as you imagine it.", ru: "Торт по вашей задумке: цветы, имена, цвета, всё как вы себе представляете.", uk: "Торт за вашим задумом: квіти, імена, кольори, усе як ви собі уявляєте." }, designHint: HINT_THEME_COLORS },
  "pastel-ferrero": { name: { en: "Ferrero Rocher cake", ru: "Торт «Ферреро Роше»", uk: "Торт «Ферреро Роше»" }, desc: { en: "Chocolate sponge, truffle, Nutella cream, a crunchy layer and chocolate mousse. 2.5 kg.", ru: "Шоколадный бисквит, трюфель, крем с Nutella, хрустящий слой и шоколадный мусс. 2,5 кг.", uk: "Шоколадний бісквіт, трюфель, крем з Nutella, хрусткий шар і шоколадний мус. 2,5 кг." } },
  "delicia-pistacho": { name: { en: "Pistachio delight", ru: "Фисташковое наслаждение", uk: "Фісташкова насолода" }, desc: { en: "Pistachio sponge, natural pistachio cream, raspberry cheesecake, raspberry jam and a crunchy layer. 2.5 kg.", ru: "Фисташковый бисквит, натуральный фисташковый крем, малиновый чизкейк, малиновый джем и хрустящий слой. 2,5 кг.", uk: "Фісташковий бісквіт, натуральний фісташковий крем, малиновий чизкейк, малиновий джем і хрусткий шар. 2,5 кг." } },
  "paraiso-tropical": { name: { en: "Tropical paradise", ru: "Тропический рай", uk: "Тропічний рай" }, desc: { en: "Coconut sponge, yoghurt cream, pineapple cheesecake, a crunchy layer and fruit jam. 2.5 kg.", ru: "Кокосовый бисквит, йогуртовый крем, ананасовый чизкейк, хрустящий слой и фруктовый джем. 2,5 кг.", uk: "Кокосовий бісквіт, йогуртовий крем, ананасовий чизкейк, хрусткий шар і фруктовий джем. 2,5 кг." } },
  "sueno-frambuesa": { name: { en: "Raspberry dream", ru: "Малиновая мечта", uk: "Малинова мрія" }, desc: { en: "Almond sponge, raspberry cream, raspberry jam, a crunchy layer and raspberry cheesecake. 2.5 kg.", ru: "Миндальный бисквит, малиновый крем, малиновый джем, хрустящий слой и малиновый чизкейк. 2,5 кг.", uk: "Мигдальний бісквіт, малиновий крем, малиновий джем, хрусткий шар і малиновий чизкейк. 2,5 кг." } },
  "magia-arandano": { name: { en: "Blueberry magic", ru: "Черничная магия", uk: "Чорнична магія" }, desc: { en: "Almond sponge, blueberry cream, lavender cheesecake, a crunchy lemon layer and blueberry jam. 2.5 kg.", ru: "Миндальный бисквит, черничный крем, лавандовый чизкейк, хрустящий лимонный слой и черничный джем. 2,5 кг.", uk: "Мигдальний бісквіт, чорничний крем, лавандовий чизкейк, хрусткий лимонний шар і чорничний джем. 2,5 кг." } },
  "gran-caramelo": { name: { en: "Grand caramel", ru: "Большая карамель", uk: "Велика карамель" }, desc: { en: "Creamy sponge, whipped cream, homemade caramel, a crunchy layer, hazelnut praline and hazelnut mousse. 2.5 kg.", ru: "Нежный бисквит, сливочный крем, домашняя карамель, хрустящий слой, ореховое пралине и мусс из фундука. 2,5 кг.", uk: "Ніжний бісквіт, вершковий крем, домашня карамель, хрусткий шар, горіхове праліне й мус із фундука. 2,5 кг." } },
  "besos-fresa-lima": { name: { en: "Strawberry & lime kisses", ru: "Поцелуи клубники и лайма", uk: "Поцілунки полуниці й лайма" }, desc: { en: "Vanilla sponge, lime cream with white chocolate, strawberry jam, a crunchy layer and strawberry cheesecake. 2.5 kg.", ru: "Ванильный бисквит, крем из лайма с белым шоколадом, клубничный джем, хрустящий слой и клубничный чизкейк. 2,5 кг.", uk: "Ванільний бісквіт, крем із лайма з білим шоколадом, полуничний джем, хрусткий шар і полуничний чизкейк. 2,5 кг." } },
  "cinnabon-canela": { name: { en: "Classic cinnamon Cinnabon", ru: "Синнабон классический с корицей", uk: "Синабон класичний із корицею" }, desc: { en: "The ideal size for one person.", ru: "Размер как раз на одного.", uk: "Розмір якраз на одного." } },
  "cinnabon-bosque": { name: { en: "Cinnabon with forest fruits", ru: "Синнабон с лесными ягодами", uk: "Синабон із лісовими ягодами" }, desc: { en: "The ideal size for one person.", ru: "Размер как раз на одного.", uk: "Розмір якраз на одного." } },
  "boda-50": { name: { en: "Two-tier wedding cake", ru: "Двухъярусный свадебный торт", uk: "Дворівневий весільний торт" }, desc: { en: "Two tiers with fresh flowers.", ru: "Два яруса со свежими цветами.", uk: "Два яруси зі свіжими квітами." }, designHint: HINT_WED },
  "boda-100": { name: { en: "Three-tier wedding cake", ru: "Трёхъярусный свадебный торт", uk: "Трирівневий весільний торт" }, desc: { en: "Three tiers with a vintage feel and sugar flowers.", ru: "Три яруса в винтажном стиле, с сахарными цветами.", uk: "Три яруси у вінтажному стилі, з цукровими квітами." }, designHint: HINT_WED },
};

/** "6–8 personas" -> en/ru */
export function servesTx(es: string): T | null {
  const m = es.match(/^([\d–]+) personas?$/);
  if (!m) return null;
  const n = m[1], last = parseInt(n.split("–").pop()!, 10);
  const ru = last === 1 ? "человек" : last >= 2 && last <= 4 ? "человека" : "человек";
  const uk = last === 1 ? "особа" : last >= 2 && last <= 4 ? "особи" : "осіб";
  return { en: `${n} people`, ru: `${n} ${ru}`, uk: `${n} ${uk}` };
}
