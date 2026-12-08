// Malé znovupoužiteľné UI prvky

export function Logo({ size = 'lg' }) {
  const textSize = size === 'lg' ? 'text-5xl sm:text-6xl' : 'text-2xl'
  return (
    <p className={`font-black tracking-tight ${textSize}`}>
      <span aria-hidden="true" className="mr-1">
        ♻️
      </span>
      <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Sort</span>
      <span className="text-slate-900">It!</span>
    </p>
  )
}

export function Button({ variant = 'primary', className = '', ...props }) {
  const variants = {
    primary:
      'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-emerald-700/30',
    secondary: 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50',
    ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  }
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-semibold transition duration-150 active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

export function Card({ className = '', ...props }) {
  return (
    <section
      className={`rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200/80 backdrop-blur sm:p-6 ${className}`}
      {...props}
    />
  )
}

export function Stat({ label, value, accent = false }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-3 py-2.5 text-center ring-1 ring-slate-200/70">
      <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">{label}</p>
      <p className={`text-2xl font-black tabular-nums ${accent ? 'text-emerald-600' : 'text-slate-900'}`}>{value}</p>
    </div>
  )
}

export function LanguageToggle({ lang, onToggle, label }) {
  return (
    <Button variant="ghost" className="px-3 py-2 text-sm" onClick={onToggle} lang={lang === 'sk' ? 'en' : 'sk'}>
      <span aria-hidden="true">🌐</span> {label}
    </Button>
  )
}
