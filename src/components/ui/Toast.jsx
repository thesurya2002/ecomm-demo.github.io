import { useEffect } from 'react'
import { useToast } from '../../context/ToastContext'

const variants = {
  info: 'border-purple/35 bg-[linear-gradient(135deg,rgba(123,47,190,0.24),rgba(26,17,48,0.85))] text-cream',
  success: 'border-gold/35 bg-[linear-gradient(135deg,rgba(200,168,75,0.22),rgba(26,17,48,0.88))] text-cream',
  error: 'border-red-500/35 bg-[linear-gradient(135deg,rgba(239,68,68,0.22),rgba(26,17,48,0.88))] text-cream',
}

export default function Toast() {
  const { toast, hideToast } = useToast()

  useEffect(() => {
    if (!toast) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      hideToast()
    }, 3000)

    return () => window.clearTimeout(timeoutId)
  }, [toast, hideToast])

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex max-w-sm flex-col gap-3">
      {toast ? (
        <div
          className={`pointer-events-auto rounded-2xl border px-4 py-3 backdrop-blur-xl shadow-[0_18px_50px_rgba(5,2,15,0.4)] animate-[toast-in_0.35s_ease-out] ${variants[toast.variant] ?? variants.info}`}
        >
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      ) : null}
    </div>
  )
}
