import { Bell } from 'lucide-react'
import { Outlet, useLocation } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import Toast from '../ui/Toast'

const pageMeta = {
  '/admin': { title: 'Dashboard', breadcrumb: 'Admin / Dashboard' },
  '/admin/products': { title: 'Products', breadcrumb: 'Admin / Products' },
  '/admin/orders': { title: 'Orders', breadcrumb: 'Admin / Orders' },
  '/admin/inventory': { title: 'Inventory', breadcrumb: 'Admin / Inventory' },
  '/admin/customers': { title: 'Customers', breadcrumb: 'Admin / Customers' },
  '/admin/seo': { title: 'SEO Manager', breadcrumb: 'Admin / SEO Manager' },
  '/admin/coupons': { title: 'Coupons', breadcrumb: 'Admin / Coupons' },
  '/admin/banners': { title: 'Banners', breadcrumb: 'Admin / Banners' },
  '/admin/settings': { title: 'Settings', breadcrumb: 'Admin / Settings' },
}

export default function AdminLayout() {
  const location = useLocation()
  const currentPage = pageMeta[location.pathname] ?? { title: 'Admin', breadcrumb: 'Admin' }

  return (
    <div className="min-h-screen bg-adminDark text-cream md:pl-[260px] pl-[70px]">
      <AdminSidebar />
      <div className="min-h-screen">
        <header className="sticky top-0 z-30 border-b border-gold/10 bg-adminDark/80 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted">{currentPage.breadcrumb}</p>
              <h1 className="mt-2 font-cinzel text-2xl text-gold">{currentPage.title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gold/15 bg-white/5 text-cream transition hover:border-gold/40 hover:text-gold"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-adminDark">
                  3
                </span>
              </button>

              <div className="flex items-center gap-3 rounded-full border border-gold/15 bg-white/5 px-3 py-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#E0C46A] via-gold to-[#A57B1B] font-semibold text-adminDark">
                  SA
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-cream">Super Admin</p>
                  <p className="text-xs text-muted">Royal dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
      <Toast />
    </div>
  )
}
