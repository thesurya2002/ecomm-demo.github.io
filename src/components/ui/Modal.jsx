export default function Modal({ children, isOpen, onClose, title }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-adminDark/70 px-4 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-3xl border border-gold/20 bg-[linear-gradient(145deg,rgba(26,17,48,0.95),rgba(15,10,30,0.92))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_30px_rgba(200,168,75,0.08)]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-2xl text-cream">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-gold/20 bg-white/5 px-3 py-1.5 text-sm font-medium text-muted transition hover:border-gold/40 hover:text-cream"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
