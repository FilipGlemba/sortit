// Koše v hre. Poradie = poradie na obrazovke a klávesová skratka (1–6).
// Systém zodpovedá najčastejšiemu triedeniu na Slovensku: plasty, kovové obaly
// a nápojové kartóny (tetrapaky) sa zbierajú spolu do žltej nádoby.
// Pre verziu konkrétneho mesta stačí upraviť tento súbor a items.js.

export const BINS = [
  {
    id: 'plastic',
    label: { sk: 'Plasty a kovy', en: 'Plastic & metal' },
    hint: { sk: 'aj tetrapaky', en: '+ drink cartons' },
    classes: 'bg-bin-plastic text-yellow-950',
    yes: {
      sk: [
        'PET fľaše bez zálohy (od oleja, octu, sirupu)',
        'obaly od kozmetiky a drogérie',
        'fólie a igelitové tašky',
        'kelímky od jogurtov',
        'konzervy, alobal, kovové viečka',
        'tetrapaky od mlieka a džúsu',
      ],
      en: [
        'PET bottles without deposit (oil, vinegar, syrup)',
        'cosmetics and cleaning bottles',
        'foils and plastic bags',
        'yogurt cups',
        'food cans, foil, metal lids',
        'milk and juice cartons',
      ],
    },
    no: {
      sk: ['zálohované fľaše a plechovky', 'obaly so zvyškami jedla alebo chemikálií'],
      en: ['deposit bottles and cans', 'packaging with food or chemical residue'],
    },
  },
  {
    id: 'paper',
    label: { sk: 'Papier', en: 'Paper' },
    hint: { sk: 'modrý kôš', en: 'blue bin' },
    classes: 'bg-bin-paper text-white',
    yes: {
      sk: ['noviny, časopisy, letáky', 'kartón a krabice (zložené)', 'zošity a papierové tašky', 'kartónové krabičky od vajec'],
      en: ['newspapers, magazines, flyers', 'cardboard and boxes (flattened)', 'notebooks and paper bags', 'cardboard egg boxes'],
    },
    no: {
      sk: ['mokrý, mastný a voskový papier', 'pokladničné bločky', 'použité vreckovky', 'tetrapaky – nikdy nie do papiera!'],
      en: ['wet, greasy or waxed paper', 'shop receipts', 'used tissues', 'drink cartons – never into paper!'],
    },
  },
  {
    id: 'glass',
    label: { sk: 'Sklo', en: 'Glass' },
    hint: { sk: 'zelený kôš', en: 'green bin' },
    classes: 'bg-bin-glass text-white',
    yes: {
      sk: ['sklenené fľaše bez zálohy', 'poháre od zaváranín, džemu a medu'],
      en: ['glass bottles without deposit', 'jars from preserves, jam and honey'],
    },
    no: {
      sk: ['porcelán a keramika', 'zrkadlá', 'drôtované sklo a autosklo', 'žiarovky'],
      en: ['porcelain and ceramics', 'mirrors', 'wired glass and car glass', 'light bulbs'],
    },
  },
  {
    id: 'bio',
    label: { sk: 'Bioodpad', en: 'Bio waste' },
    hint: { sk: 'hnedý kôš', en: 'brown bin' },
    classes: 'bg-bin-bio text-white',
    yes: {
      sk: ['šupky a zvyšky ovocia a zeleniny', 'kávová usadenina', 'lístie a tráva'],
      en: ['fruit and vegetable peels and scraps', 'coffee grounds', 'leaves and grass'],
    },
    no: {
      sk: ['mäso, kosti a ryby', 'mliečne výrobky a tekuté zvyšky jedál', 'oleje', 'igelitové vrecká'],
      en: ['meat, bones and fish', 'dairy and liquid food leftovers', 'oils', 'plastic bags'],
    },
  },
  {
    id: 'mixed',
    label: { sk: 'Zmesový', en: 'General waste' },
    hint: { sk: 'čierny kôš', en: 'black bin' },
    classes: 'bg-bin-mixed text-white',
    yes: {
      sk: ['mastné a znečistené obaly', 'použité vreckovky a hygienické potreby', 'porcelán a zrkadlá', 'pokladničné bločky'],
      en: ['greasy and dirty packaging', 'used tissues and hygiene products', 'porcelain and mirrors', 'shop receipts'],
    },
    no: {
      sk: ['všetko, čo sa dá vytriediť', 'batérie a elektronika (zberný dvor, obchod)', 'lieky (lekáreň)'],
      en: ['anything that can be sorted', 'batteries and electronics (collection yard, shop)', 'medicines (pharmacy)'],
    },
  },
  {
    // Slovenská špecialita: zálohované obaly sa nevyhadzujú, ale vracajú do obchodu
    id: 'deposit',
    label: { sk: 'Vrátiť do obchodu', en: 'Return to shop' },
    hint: { sk: 'záloha 15 c', en: '15 c deposit' },
    classes: 'bg-bin-deposit text-white',
    buttonExtra: 'outline-2 outline-dashed outline-offset-2 outline-teal-600', // len na hernom tlačidle
    yes: {
      sk: ['PET fľaše so symbolom zálohy', 'plechovky so symbolom zálohy'],
      en: ['PET bottles with the deposit logo', 'cans with the deposit logo'],
    },
    no: {
      sk: ['fľaše a plechovky bez symbolu zálohy – tie patria do triedeného zberu'],
      en: ['bottles and cans without the deposit logo – sort those normally'],
    },
  },
]

export const BIN_BY_ID = Object.fromEntries(BINS.map((bin) => [bin.id, bin]))
