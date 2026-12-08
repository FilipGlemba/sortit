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
]
