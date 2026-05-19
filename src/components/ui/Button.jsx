export default function Button({
  children,
  className = '',
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const variants = {
    primary:
      'bg-gradient-to-r from-[#E0C46A] via-gold to-[#A57B1B] text-adminDark shadow-[0_12px_30px_rgba(200,168,75,0.35)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200,168,75,0.45)]',
    secondary:
      'bg-gradient-to-r from-purple to-[#5B2390] text-cream shadow-[0_12px_30px_rgba(123,47,190,0.35)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(123,47,190,0.45)]',
    danger:
      'bg-gradient-to-r from-red-500 to-red-700 text-white shadow-[0_12px_30px_rgba(239,68,68,0.35)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(239,68,68,0.45)]',
    ghost:
      'border border-gold/30 bg-white/5 text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/10',
  }

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
