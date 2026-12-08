import { Emoji } from './ui'

// Karta predmetu – rovnaký vzhľad v hre, návode aj na domovskej obrazovke
export function ItemCard({ item, lang, size = 'md', wobble = false }) {
  const sizes = {
    sm: { box: 'w-28 px-2 py-2', emoji: 'text-3xl', text: 'text-[10px]' },
    md: { box: 'w-40 px-3 py-2.5 sm:w-48', emoji: 'text-5xl', text: 'text-xs sm:text-sm' },
  }[size]

  return (
    <div
      className={`flex flex-col items-center gap-1.5 rounded-2xl bg-white shadow-lg shadow-slate-900/10 ring-1 ring-slate-200 ${sizes.box} ${
        wobble ? 'animate-wobble' : ''
      }`}
    >
      <Emoji className={`drop-shadow-sm ${sizes.emoji}`}>{item.emoji}</Emoji>
      <span className={`text-center leading-snug font-semibold text-slate-700 ${sizes.text}`}>{item.name[lang]}</span>
    </div>
  )
}
