const variants = {
  pending: 'border-amber-400/30 bg-amber-400/15 text-amber-200',
  processing: 'border-sky-400/30 bg-sky-400/15 text-sky-200',
  shipped: 'border-purple-400/30 bg-purple-400/15 text-purple-200',
  delivered: 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200',
  cancelled: 'border-red-400/30 bg-red-400/15 text-red-200',
  default: 'border-gold/30 bg-gold/10 text-gold',
}

export default function Badge({ children, className = '', variant = 'default' }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-md ${variants[variant] ?? variants.default} ${className}`}
    >
      {children}
    </span>
  )
}
