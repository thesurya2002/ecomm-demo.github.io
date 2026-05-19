import {
  Image,
  LayoutDashboard,
  LogOut,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Tag,
  Users,
  Warehouse,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const adminLinks = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Orders', to: '/admin/orders', icon: ShoppingCart },
  { label: 'Inventory', to: '/admin/inventory', icon: Warehouse },
  { label: 'Customers', to: '/admin/customers', icon: Users },
  { label: 'SEO Manager', to: '/admin/seo', icon: Search },
  { label: 'Coupons', to: '/admin/coupons', icon: Tag },
  { label: 'Banners', to: '/admin/banners', icon: Image },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

export default function AdminSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[70px] flex-col justify-between border-r border-gold/10 bg-adminDark px-3 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:w-[260px] md:px-5">
      <div className="space-y-6">
        <div className="flex items-center gap-3 md:items-start">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E0C46A] via-gold to-[#A57B1B] font-semibold text-adminDark shadow-[0_10px_24px_rgba(200,168,75,0.3)]">
            SA
          </div>
          <div className="hidden min-w-0 md:block">
            <p className="text-sm font-semibold text-cream">Super Admin</p>
            <p className="mt-1 text-xs text-muted">Shri Gopal Store</p>
          </div>
        </div>

        <div className="hidden h-px bg-gradient-to-r from-gold/60 to-transparent md:block" />

        <nav className="space-y-1.5">
          {adminLinks.map((link) => {
            const Icon = link.icon

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/admin'}
                title={link.label}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-r-2xl border-l-4 px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'border-gold bg-gold/10 text-gold shadow-[0_0_18px_rgba(200,168,75,0.14)]'
                      : 'border-transparent text-cream hover:border-purple/50 hover:bg-purple/15 hover:text-gold'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="hidden md:inline">{link.label}</span>
                <span className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-xl border border-gold/15 bg-surface px-3 py-1.5 text-xs text-cream shadow-lg group-hover:max-md:block">
                  {link.label}
                </span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <button
        type="button"
        title="Exit Admin"
        className="group relative flex items-center gap-3 rounded-r-2xl border-l-4 border-transparent px-3 py-3 text-sm font-medium text-red-300 transition hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-200"
      >
        <LogOut className="h-5 w-5 shrink-0" />
        <span className="hidden md:inline">Exit Admin</span>
        <span className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-xl border border-red-400/20 bg-surface px-3 py-1.5 text-xs text-red-200 shadow-lg group-hover:max-md:block">
          Exit Admin
        </span>
      </button>
    </aside>
  )
}
