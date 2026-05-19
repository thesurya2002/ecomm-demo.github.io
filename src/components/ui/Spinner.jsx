export default function Spinner({ className = '' }) {
  return (
    <span
      className={`inline-block h-5 w-5 animate-spin rounded-full border-2 border-gold/20 border-t-gold border-r-gold shadow-[0_0_18px_rgba(200,168,75,0.35)] ${className}`}
      aria-label="Loading"
      role="status"
    />
  )
}
