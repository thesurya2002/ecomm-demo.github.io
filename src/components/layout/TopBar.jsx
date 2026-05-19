import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function TopBar({ onMenuToggle }) {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b border-gold/10 bg-adminDark/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 bg-white/5 text-gold transition hover:border-gold/45 hover:bg-gold/10 lg:hidden"
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
            </span>
          </button>
          <div>
            <p className="font-cinzel text-xl text-gold sm:text-2xl">Shri Gopal Store</p>
            <p className="hidden text-sm text-muted sm:block">Divine collections for Ladoo Gopal seva.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="rounded-full border border-gold/25 bg-white/5 px-4 py-2 text-sm font-medium text-cream transition hover:border-gold/45 hover:bg-gold/10"
          >
            Cart ({itemCount})
          </Link>
        </div>
      </div>
    </header>
  )
}
