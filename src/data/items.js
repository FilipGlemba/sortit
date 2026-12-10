// Predmety, ktoré padajú. `bin` musí zodpovedať id v bins.js.
// Pravidlá = najčastejší systém na Slovensku. Pred prezentáciou over podľa mesta Poprad.

export const ITEMS = [
  // ♻️ Zálohované obaly – vracajú sa do obchodu
  {
    id: 'pet-deposit',
    emoji: '💧',
    bin: 'deposit',
    name: { sk: 'PET fľaša od vody so symbolom zálohy', en: 'Water bottle with deposit logo' },
    tip: {
      sk: 'Zálohovaná fľaša nepatrí do koša. Vráť ju v obchode a dostaneš 15 centov.',
      en: 'Deposit bottles don’t go in a bin. Return it to a shop and get 15 cents back.',
    },
  },
  {
    id: 'can-deposit',
    emoji: '🥤',
    bin: 'deposit',
    name: { sk: 'Plechovka od limonády so zálohou', en: 'Soda can with deposit logo' },
    tip: {
      sk: 'Plechovky so symbolom zálohy vráť do automatu v obchode, nehádž ich do žltého koša.',
      en: 'Cans with the deposit logo go back to the shop, not into the yellow bin.',
    },
  },

  // 🟡 Plasty, kovy a tetrapaky
  {
    id: 'shampoo',
    emoji: '🧴',
    bin: 'plastic',
    name: { sk: 'Prázdna fľaša od šampónu', en: 'Empty shampoo bottle' },
    tip: { sk: 'Plastové obaly od kozmetiky patria do žltého koša.', en: 'Plastic cosmetics packaging goes into the yellow bin.' },
  },
  {
    id: 'yogurt',
    emoji: '🥄',
    bin: 'plastic',
    name: { sk: 'Vyprázdnený kelímok od jogurtu', en: 'Empty yogurt cup' },
    tip: { sk: 'Kelímok stačí vyprázdniť, umývať ho netreba.', en: 'Just empty the cup, no need to wash it.' },
  },
  {
    id: 'plastic-bag',
    emoji: '🛍️',
    bin: 'plastic',
    name: { sk: 'Igelitová taška', en: 'Plastic bag' },
    tip: { sk: 'Fólie a igelitky patria do žltého koša.', en: 'Plastic bags and foils go into the yellow bin.' },
  },
  {
    id: 'juice-carton',
    emoji: '🧃',
    bin: 'plastic',
    name: { sk: 'Krabica od džúsu (tetrapak)', en: 'Juice carton' },
    tip: {
      sk: 'Tetrapak nikdy nepatrí do papiera – má vrstvy plastu a hliníka. Vo väčšine obcí ide do žltej.',
      en: 'Cartons never go into paper – they contain plastic and aluminium. Most towns collect them in yellow.',
    },
  },
  {
    id: 'food-can',
    emoji: '🥫',
    bin: 'plastic',
    name: { sk: 'Konzerva od fazule', en: 'Bean can' },
    tip: {
      sk: 'Vo väčšine obcí sa kovové obaly zbierajú spolu s plastmi do žltej nádoby.',
      en: 'In most Slovak towns, metal packaging is collected with plastic in the yellow bin.',
    },
  },
  {
    id: 'jar-lid',
    emoji: '🔩',
    bin: 'plastic',
    name: { sk: 'Kovové viečko od zaváraniny', en: 'Metal jar lid' },
    tip: { sk: 'Viečko oddeľ od pohára: viečko do žltej, pohár do skla.', en: 'Separate the lid: lid into yellow, jar into glass.' },
  },
  {
    id: 'foil',
    emoji: '🍫',
    bin: 'plastic',
    name: { sk: 'Čistý alobal od čokolády', en: 'Clean chocolate foil' },
    tip: { sk: 'Čistý alobal je kov, patrí do žltého koša.', en: 'Clean foil is metal, it goes into the yellow bin.' },
  },

  // 🔵 Papier
  {
    id: 'newspaper',
    emoji: '📰',
    bin: 'paper',
    name: { sk: 'Noviny', en: 'Newspaper' },
    tip: { sk: 'Noviny a časopisy patria do papiera.', en: 'Newspapers and magazines go into paper.' },
  },
  {
    id: 'cardboard',
    emoji: '📦',
    bin: 'paper',
    name: { sk: 'Čistá kartónová krabica', en: 'Clean cardboard box' },
    tip: { sk: 'Krabicu najprv zlož, zaberie menej miesta.', en: 'Flatten the box first so it takes less space.' },
  },
  {
    id: 'notebook',
    emoji: '📓',
    bin: 'paper',
    name: { sk: 'Starý zošit', en: 'Old notebook' },
    tip: { sk: 'Zošity patria do papiera, aj so sponkami.', en: 'Notebooks go into paper, staples are fine.' },
  },
  {
    id: 'egg-box',
    emoji: '🥚',
    bin: 'paper',
    name: { sk: 'Kartónová krabička od vajec', en: 'Cardboard egg box' },
    tip: { sk: 'Kartónové obaly od vajec patria do papiera.', en: 'Cardboard egg boxes go into paper.' },
  },

  // 🟢 Sklo
  {
    id: 'jam-jar',
    emoji: '🍓',
    bin: 'glass',
    name: { sk: 'Pohár od jahodového džemu', en: 'Strawberry jam jar' },
    tip: { sk: 'Sklenené poháre patria do skla. Viečko daj do žltej.', en: 'Glass jars go into glass. The lid goes into yellow.' },
  },
  {
    id: 'honey-jar',
    emoji: '🍯',
    bin: 'glass',
    name: { sk: 'Prázdny pohár od medu', en: 'Empty honey jar' },
    tip: { sk: 'Obalové sklo patrí do zeleného kontajnera.', en: 'Glass packaging goes into the green container.' },
  },

  // 🟤 Bioodpad
  {
    id: 'banana',
    emoji: '🍌',
    bin: 'bio',
    name: { sk: 'Šupka z banánu', en: 'Banana peel' },
    tip: { sk: 'Šupky z ovocia patria do bioodpadu.', en: 'Fruit peels go into bio waste.' },
  },
  {
    id: 'apple',
    emoji: '🍎',
    bin: 'bio',
    name: { sk: 'Ohryzok z jablka', en: 'Apple core' },
    tip: { sk: 'Zvyšky ovocia a zeleniny patria do bioodpadu.', en: 'Fruit and veg scraps go into bio waste.' },
  },
  {
    id: 'coffee',
    emoji: '☕',
    bin: 'bio',
    name: { sk: 'Kávová usadenina', en: 'Coffee grounds' },
    tip: { sk: 'Kávová usadenina je skvelý bioodpad.', en: 'Coffee grounds are great bio waste.' },
  },
  {
    id: 'leaves',
    emoji: '🍂',
    bin: 'bio',
    name: { sk: 'Lístie', en: 'Leaves' },
    tip: { sk: 'Lístie a tráva patria do bioodpadu.', en: 'Leaves and grass go into bio waste.' },
  },

  // ⚫ Zmesový odpad – zradné predmety
  {
    id: 'pizza-box',
    emoji: '🍕',
    bin: 'mixed',
    name: { sk: 'Mastná krabica od pizze', en: 'Greasy pizza box' },
    tip: {
      sk: 'Mastný papier sa nedá recyklovať. Čistú časť krabice môžeš odtrhnúť do papiera.',
      en: 'Greasy paper can’t be recycled. Tear off the clean part for paper.',
    },
  },
  {
    id: 'receipt',
    emoji: '🧾',
    bin: 'mixed',
    name: { sk: 'Pokladničný bloček', en: 'Shop receipt' },
    tip: { sk: 'Bločky sú z termopapiera, ten do papiera nepatrí.', en: 'Receipts are thermal paper, which can’t be recycled with paper.' },
  },
  {
    id: 'tissue',
    emoji: '🤧',
    bin: 'mixed',
    name: { sk: 'Použitá vreckovka', en: 'Used tissue' },
    tip: { sk: 'Použité hygienické papiere patria do zmesového odpadu.', en: 'Used tissues go into general waste.' },
  },
  {
    id: 'mirror',
    emoji: '🪞',
    bin: 'mixed',
    name: { sk: 'Rozbité zrkadlo', en: 'Broken mirror' },
    tip: {
      sk: 'Zrkadlo nie je obalové sklo, má kovovú vrstvu. Do skla nepatrí.',
      en: 'A mirror isn’t packaging glass, it has a metal layer. Not for the glass bin.',
    },
  },
  {
    id: 'teapot',
    emoji: '🫖',
    bin: 'mixed',
    name: { sk: 'Rozbitá porcelánová kanvica', en: 'Broken porcelain teapot' },
    tip: {
      sk: 'Porcelán a keramika nie sú sklo. Pokazia celú várku recyklovaného skla.',
      en: 'Porcelain isn’t glass. It can ruin a whole batch of recycled glass.',
    },
  },

  // ===== Rozšírenie: viac predmetov, aby sa odpovede nedali zapamätať =====

  // ♻️ Zálohované
  {
    id: 'energy-can',
    emoji: '⚡',
    bin: 'deposit',
    name: { sk: 'Plechovka od energetického nápoja so zálohou', en: 'Energy drink can with deposit logo' },
    tip: { sk: 'Symbol zálohy = vrátiť do obchodu, aj keď je to plechovka.', en: 'Deposit logo = back to the shop, even for a can.' },
  },
  {
    id: 'ice-tea',
    emoji: '🧊',
    bin: 'deposit',
    name: { sk: 'PET fľaša od ľadového čaju so zálohou', en: 'Iced tea bottle with deposit logo' },
    tip: { sk: 'Nápojové PET fľaše so symbolom zálohy vráť do automatu.', en: 'Drink bottles with the deposit logo go into the return machine.' },
  },

  // 🟡 Plasty, kovy, tetrapaky
  {
    id: 'detergent',
    emoji: '🧽',
    bin: 'plastic',
    name: { sk: 'Prázdna fľaša od saponátu', en: 'Empty washing-up liquid bottle' },
    tip: { sk: 'Plastové obaly od drogérie patria do žltého koša.', en: 'Plastic cleaning bottles go into the yellow bin.' },
  },
  {
    id: 'milk-carton',
    emoji: '🥛',
    bin: 'plastic',
    name: { sk: 'Krabica od mlieka (tetrapak)', en: 'Milk carton' },
    tip: { sk: 'Tetrapak nie je papier! V Poprade patrí do žltej nádoby.', en: 'A carton is not paper! In Poprad it goes into the yellow bin.' },
  },
  {
    id: 'bubble-wrap',
    emoji: '🫧',
    bin: 'plastic',
    name: { sk: 'Bublinková fólia', en: 'Bubble wrap' },
    tip: { sk: 'Fólie patria do plastov, ideálne čisté a stlačené.', en: 'Foils go into plastic, ideally clean and squashed.' },
  },
  {
    id: 'oil-bottle',
    emoji: '🫒',
    bin: 'plastic',
    name: { sk: 'Prázdna PET fľaša od oleja', en: 'Empty plastic oil bottle' },
    tip: { sk: 'PET fľaše bez zálohy (olej, ocot, sirup) idú do žltej.', en: 'PET bottles without deposit (oil, vinegar, syrup) go into yellow.' },
  },
  {
    id: 'tuna-can',
    emoji: '🐟',
    bin: 'plastic',
    name: { sk: 'Konzerva od tuniaka', en: 'Tuna can' },
    tip: { sk: 'Kovové obaly od jedla patria do žltej, stačí ich vyprázdniť.', en: 'Metal food tins go into yellow, just empty them.' },
  },

  // 🔵 Papier
  {
    id: 'magazine',
    emoji: '📖',
    bin: 'paper',
    name: { sk: 'Starý časopis', en: 'Old magazine' },
    tip: { sk: 'Časopisy patria do papiera, aj lesklé.', en: 'Magazines go into paper, glossy ones too.' },
  },
  {
    id: 'toilet-roll',
    emoji: '🧻',
    bin: 'paper',
    name: { sk: 'Kartónová rolka od toaletného papiera', en: 'Cardboard toilet roll tube' },
    tip: { sk: 'Kartónová rolka je čistý papier – patrí do modrého koša.', en: 'The cardboard tube is clean paper – blue bin.' },
  },
  {
    id: 'envelope',
    emoji: '✉️',
    bin: 'paper',
    name: { sk: 'Papierová obálka', en: 'Paper envelope' },
    tip: { sk: 'Obálky patria do papiera.', en: 'Envelopes go into paper.' },
  },
  {
    id: 'cereal-box',
    emoji: '🥣',
    bin: 'paper',
    name: { sk: 'Krabica od cereálií', en: 'Cereal box' },
    tip: { sk: 'Kartónovú krabicu zlož, plastové vrecko z nej daj do žltej.', en: 'Flatten the box; the plastic bag inside goes into yellow.' },
  },

  // 🟢 Sklo
  {
    id: 'pickle-jar',
    emoji: '🥒',
    bin: 'glass',
    name: { sk: 'Pohár od uhoriek', en: 'Pickle jar' },
    tip: { sk: 'Poháre od zaváranín patria do skla, viečko do žltej.', en: 'Jars go into glass, the lid into yellow.' },
  },
  {
    id: 'wine-bottle',
    emoji: '🍷',
    bin: 'glass',
    name: { sk: 'Sklenená fľaša od vína', en: 'Glass wine bottle' },
    tip: { sk: 'Sklenené fľaše bez zálohy patria do zeleného kontajnera.', en: 'Glass bottles without a deposit go into the green container.' },
  },
  {
    id: 'syrup-bottle',
    emoji: '🍶',
    bin: 'glass',
    name: { sk: 'Sklenená fľaša od sirupu', en: 'Glass syrup bottle' },
    tip: { sk: 'Obalové sklo patrí do skla, uzáver daj zvlášť.', en: 'Glass packaging goes into glass, the cap separately.' },
  },

  // 🟤 Bioodpad
  {
    id: 'potato-peel',
    emoji: '🥔',
    bin: 'bio',
    name: { sk: 'Šupky zo zemiakov', en: 'Potato peels' },
    tip: { sk: 'Šupky zo zeleniny patria do bioodpadu.', en: 'Vegetable peels go into bio waste.' },
  },
  {
    id: 'orange-peel',
    emoji: '🍊',
    bin: 'bio',
    name: { sk: 'Šupka z pomaranča', en: 'Orange peel' },
    tip: { sk: 'Šupky z ovocia patria do bioodpadu.', en: 'Fruit peels go into bio waste.' },
  },
  {
    id: 'grass',
    emoji: '🌱',
    bin: 'bio',
    name: { sk: 'Pokosená tráva', en: 'Cut grass' },
    tip: { sk: 'Tráva a lístie zo záhrady patria do bioodpadu.', en: 'Grass and leaves from the garden go into bio waste.' },
  },
  {
    id: 'flowers',
    emoji: '💐',
    bin: 'bio',
    name: { sk: 'Zvädnuté kvety (bez fólie)', en: 'Wilted flowers (no wrapping)' },
    tip: { sk: 'Kvety do bioodpadu, fóliu a gumičku do žltej.', en: 'Flowers into bio waste, wrapping and rubber band into yellow.' },
  },

  // ⚫ Zmesový
  {
    id: 'diaper',
    emoji: '🧷',
    bin: 'mixed',
    name: { sk: 'Použitá plienka', en: 'Used nappy' },
    tip: { sk: 'Plienky a hygienické potreby patria do zmesového odpadu.', en: 'Nappies and hygiene products go into general waste.' },
  },
  {
    id: 'cigarette',
    emoji: '🚬',
    bin: 'mixed',
    name: { sk: 'Ohorok z cigarety', en: 'Cigarette butt' },
    tip: { sk: 'Ohorky patria do zmesového – nikdy nie na zem.', en: 'Cigarette butts go into general waste – never on the ground.' },
  },
  {
    id: 'chewing-gum',
    emoji: '🍬',
    bin: 'mixed',
    name: { sk: 'Žuvačka', en: 'Chewing gum' },
    tip: { sk: 'Žuvačka sa nedá recyklovať ani kompostovať.', en: 'Chewing gum can’t be recycled or composted.' },
  },
  {
    id: 'light-bulb',
    emoji: '💡',
    bin: 'mixed',
    name: { sk: 'Klasická žiarovka (nie LED)', en: 'Old-style light bulb (not LED)' },
    tip: {
      sk: 'Klasická žiarovka nie je obalové sklo. LED a úsporné žiarovky patria do zberného boxu.',
      en: 'An old bulb isn’t packaging glass. LED and energy-saving bulbs go to a collection box.',
    },
  },
  {
    id: 'baking-paper',
    emoji: '🧁',
    bin: 'mixed',
    name: { sk: 'Použitý papier na pečenie', en: 'Used baking paper' },
    tip: { sk: 'Papier na pečenie má silikónovú vrstvu – do papiera nepatrí.', en: 'Baking paper has a silicone coating – not for the paper bin.' },
  },
  {
    id: 'broken-plate',
    emoji: '🍽️',
    bin: 'mixed',
    name: { sk: 'Rozbitý keramický tanier', en: 'Broken ceramic plate' },
    tip: { sk: 'Keramika nie je sklo – patrí do zmesového odpadu.', en: 'Ceramics aren’t glass – they go into general waste.' },
  },
]
