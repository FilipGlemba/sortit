import { BIN_BY_ID } from '../data/bins'
import { BinIcon, ReturnIcon } from './icons'

function BinGlyph({ binId, className }) {
  return binId === 'deposit' ? <ReturnIcon className={className} /> : <BinIcon className={className} />
}

// Veľké tlačidlo koša v hre
export function BinButton({ bin, index, lang, state = 'idle', shakeKey, onClick, disabled = false }) {
  const ring = {
    idle: '',
    correct: 'ring-4 ring-emerald-300',
    wrong: 'ring-4 ring-red-400',
    answer: 'ring-4 ring-emerald-400 animate-bump',
  }[state]

  return (
    <button
      type="button"
      onClick={() => onClick(bin.id)}
      disabled={disabled}
      aria-keyshortcuts={String(index + 1)}
      className={`relative flex min-h-22 flex-col items-center justify-center gap-0.5 rounded-2xl px-1.5 py-2.5 text-center shadow-sm transition duration-150 select-none hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:pointer-events-none ${bin.classes} ${bin.buttonExtra ?? ''} ${ring}`}
    >
      <span className="absolute top-1.5 left-2 text-[10px] font-bold opacity-60" aria-hidden="true">
        {index + 1}
      </span>
      <span key={shakeKey} className={`flex flex-col items-center gap-0.5 ${state === 'wrong' ? 'animate-shake' : ''}`}>
        <BinGlyph binId={bin.id} className="size-6" />
        <span className="text-[13px] leading-tight font-bold">{bin.label[lang]}</span>
        <span className="text-[10px] leading-tight opacity-80">{bin.hint[lang]}</span>
      </span>
    </button>
  )
}

// Malý farebný štítok koša do textu
export function BinChip({ binId, lang, className = '' }) {
  const bin = BIN_BY_ID[binId]
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-bold whitespace-nowrap ${bin.classes} ${className}`}
    >
      <BinGlyph binId={binId} className="size-3.5" />
      {bin.label[lang]}
    </span>
  )
}

// Pásik farieb všetkých košov (dekorácia)
export function BinStripe({ bins, highlightId }) {
  return (
    <div className="flex justify-center gap-1.5" aria-hidden="true">
      {bins.map((bin) => (
        <span
          key={bin.id}
          className={`h-10 w-9 rounded-b-xl rounded-t-md shadow-sm transition sm:w-11 ${bin.classes} ${
            highlightId && highlightId !== bin.id ? 'opacity-35' : ''
          } ${highlightId === bin.id ? 'ring-4 ring-emerald-300' : ''}`}
        />
      ))}
    </div>
  )
}
