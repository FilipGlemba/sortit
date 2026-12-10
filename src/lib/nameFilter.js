// Jednoduchý filter nevhodných mien pre rebríček (slovenčina + angličtina).
// Nie je dokonalý – je to prvá ochrana; na projektore sa dá záznam ešte skryť tlačidlom.

const BLOCKED_STEMS = [
  // slovenské / české
  'kokot', 'kkt', 'picus', 'pici', 'picu', 'pice', 'picovin', 'jeban', 'jebn', 'jebem', 'jebat', 'vyjeb',
  'kurv', 'kurev', 'zmrd', 'chuj', 'mrdat', 'mrdk', 'sracka', 'hovn', 'kunda', 'buzik', 'buzerant',
  'cigan', 'negr', 'debil', 'kreten', 'idiot', 'prdel',
  // anglické
  'fuck', 'fck', 'shit', 'bitch', 'cunt', 'dick', 'cock', 'pussy', 'whore', 'slut', 'nigg', 'retard',
  'asshole', 'penis', 'vagin', 'porn', 'nazi', 'hitler',
]

// Odstráni diakritiku a bežné triky (k0k0t, f*ck, s.h.i.t)
function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/[1!|]/g, 'i')
    .replace(/3/g, 'e')
    .replace(/[4@]/g, 'a')
    .replace(/[5$]/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-z]/g, '')
}

export function isInappropriate(name) {
  const clean = normalize(name)
  return BLOCKED_STEMS.some((stem) => clean.includes(stem))
}

// Nevhodné meno nahradí neutrálnym „Hráč 37“, ostatné vráti bez zmeny
export function sanitizePlayerName(name, fallback = 'Hráč') {
  if (!isInappropriate(name)) return name
  return `${fallback} ${Math.floor(10 + Math.random() * 90)}`
}
