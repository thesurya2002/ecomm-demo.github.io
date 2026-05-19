import { Outlet, Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import AdminLayout from './components/layout/AdminLayout'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import Toast from './components/ui/Toast'
import About from './pages/user/About'
import Cart from './pages/user/Cart'
import Contact from './pages/user/Contact'
import Home from './pages/user/Home'
import Login from './pages/user/Login'
import ProductDetail from './pages/user/ProductDetail'
import Register from './pages/user/Register'
import Shop from './pages/user/Shop'
import Success from './pages/user/Success'
import Banners from './pages/admin/Banners'
import Coupons from './pages/admin/Coupons'
import Customers from './pages/admin/Customers'
import Dashboard from './pages/admin/Dashboard'
import Inventory from './pages/admin/Inventory'
import Orders from './pages/admin/Orders'
import Products from './pages/admin/Products'
import SEO from './pages/admin/SEO'
import Settings from './pages/admin/Settings'

function UserLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-cream lg:pl-[260px]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="min-h-screen">
        <TopBar onMenuToggle={() => setIsSidebarOpen(true)} />
        <main onClick={() => isSidebarOpen && setIsSidebarOpen(false)}>
          <Outlet />
        </main>
      </div>
      <Toast />
    </div>
  )
}

function NotFound() {
  return (
    <div className="page-shell">
      <div className="rounded-3xl border border-gold/15 bg-surface p-8 text-center">
        <h1 className="section-title">Page Not Found</h1>
        <p className="mt-3 text-sm text-muted">The page you requested is not available.</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<UserLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/success" element={<Success />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="orders" element={<Orders />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="customers" element={<Customers />} />
        <Route path="seo" element={<SEO />} />
        <Route path="coupons" element={<Coupons />} />
        <Route path="banners" element={<Banners />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
