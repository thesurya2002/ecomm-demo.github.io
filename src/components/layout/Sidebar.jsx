import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-adminDark/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[260px] flex-col justify-between border-r border-gold/10 bg-surface px-6 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="space-y-8">
          <div>
            <p className="font-cinzel text-2xl font-semibold text-gold">🪷 Shri Gopal Store</p>
            <p className="mt-2 text-sm text-muted">Divine essentials for Ladoo Gopal seva.</p>
          </div>

          <nav className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-r-2xl border-l-4 px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'border-gold bg-gold/10 text-gold shadow-[0_0_18px_rgba(200,168,75,0.18)]'
                      : 'border-transparent text-cream hover:border-gold/40 hover:bg-white/5 hover:text-gold'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5"
        >
          WhatsApp Us
        </a>
      </aside>
    </>
  )
}
