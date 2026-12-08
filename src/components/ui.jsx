import { useEffect, useId } from 'react'
import { ArrowLeftIcon, GlobeIcon } from './icons'

// Malé znovupoužiteľné UI prvky

export function Emoji({ children, className = '' }) {
  return (
    <span className={`font-emoji leading-none ${className}`} aria-hidden="true">
      {children}
    </span>
  )
}

export function Logo({ size = 'lg' }) {
  const textSize = size === 'lg' ? 'text-5xl sm:text-6xl' : 'text-2xl'
  return (
    <span className={`inline-flex items-center gap-1 font-black tracking-tight ${textSize}`}>
      <Emoji>♻️</Emoji>
      <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Sort</span>
      <span className="text-slate-900">It!</span>
    </span>
  )
}

const BUTTON_VARIANTS = {
  primary:
    'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-emerald-700/30',
  secondary: 'bg-white text-slate-800 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300',
  ghost: 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900',
  dark: 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800',
}

// Veľkosti ako prop, nie cez className – inak by sa triedy paddingu bili (px-5 vs px-0)
const BUTTON_SIZES = {
  sm: 'min-h-9 px-3 py-1.5 text-sm',
  md: 'min-h-11 px-5 py-2.5',
  lg: 'min-h-14 px-8 py-3.5 text-lg',
  icon: 'size-11 shrink-0',
}

export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-semibold ${BUTTON_SIZES[size]} transition duration-150 select-none active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON_VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}

export function Card({ as: Tag = 'section', className = '', ...props }) {
  return (
    <Tag
      className={`rounded-3xl bg-white/85 p-5 shadow-sm ring-1 ring-slate-200/80 backdrop-blur sm:p-6 ${className}`}
      {...props}
    />
  )
}

export function Stat({ label, value, accent = false }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-2 py-3 text-center ring-1 ring-slate-200/70">
      <p className="text-[11px] font-medium text-slate-500">{label}</p>
      <p className={`mt-0.5 text-2xl font-black tabular-nums ${accent ? 'text-emerald-600' : 'text-slate-900'}`}>
        {value}
      </p>
    </div>
  )
}

export function LanguageToggle({ lang, onToggle, label }) {
  return (
    <Button variant="ghost" size="sm" onClick={onToggle} lang={lang === 'sk' ? 'en' : 'sk'}>
      <GlobeIcon className="size-4" /> {label}
    </Button>
  )
}

// Horná lišta podstránok: späť + nadpis + voliteľná akcia vpravo
export function ScreenHeader({ onBack, backLabel, title, children }) {
  return (
    <header className="flex items-center gap-2">
      {onBack && (
        <Button variant="ghost" size="icon" onClick={onBack} aria-label={backLabel}>
          <ArrowLeftIcon />
        </Button>
      )}
      {title && <h1 className="flex-1 text-xl font-bold">{title}</h1>}
      {!title && <div className="flex-1" />}
      {children}
    </header>
  )
}

// Prístupné modálne okno: rola dialog, Escape zatvára, fokus ide na prvé tlačidlo (autoFocus)
export function Modal({ title, onClose, children }) {
  const titleId = useId()

  useEffect(() => {
    if (!onClose) return undefined
    const handleKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 backdrop-blur-sm sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-sm animate-fade-in rounded-3xl bg-white p-6 shadow-2xl"
      >
        <h2 id={titleId} className="text-center text-2xl font-black">
          {title}
        </h2>
        {children}
      </div>
    </div>
  )
}
