// Koše v hre. Poradie = poradie na obrazovke a klávesová skratka (1–7).
// Triedy farieb sú celé reťazce, aby ich Tailwind našiel pri builde.
// Pre verziu iného mesta stačí upraviť tento súbor a items.js.

export const BINS = [
  {
    id: 'plastic',
    label: { sk: 'Plasty', en: 'Plastic' },
    classes: 'bg-bin-plastic text-yellow-950 ring-yellow-500',
  },
  {
    id: 'paper',
    label: { sk: 'Papier', en: 'Paper' },
    classes: 'bg-bin-paper text-white ring-blue-800',
  },
  {
    id: 'glass',
    label: { sk: 'Sklo', en: 'Glass' },
    classes: 'bg-bin-glass text-white ring-green-800',
  },
  {
    id: 'metal',
    label: { sk: 'Kovy', en: 'Metal' },
    classes: 'bg-bin-metal text-white ring-red-800',
  },
  {
    id: 'bio',
    label: { sk: 'Bioodpad', en: 'Bio waste' },
    classes: 'bg-bin-bio text-white ring-amber-950',
  },
  {
    id: 'mixed',
    label: { sk: 'Zmesový', en: 'General' },
    classes: 'bg-bin-mixed text-white ring-black',
  },
  {
    // Slovenská špecialita: zálohované obaly sa nevyhadzujú, ale vracajú do obchodu
    id: 'deposit',
    label: { sk: 'Vrátiť do obchodu', en: 'Return to shop' },
    gridClass: 'col-span-2 sm:col-span-1', // na mobile vyplní posledný riadok a vynikne
    classes: 'bg-bin-deposit text-white ring-teal-800 outline-2 outline-dashed outline-offset-2 outline-teal-600',
  },
]

export const BIN_BY_ID = Object.fromEntries(BINS.map((bin) => [bin.id, bin]))
