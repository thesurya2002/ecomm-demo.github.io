export default function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl border border-gold/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(5,2,15,0.45),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_35px_rgba(200,168,75,0.08)] ${className}`}
    >
      {children}
    </div>
  )
}
