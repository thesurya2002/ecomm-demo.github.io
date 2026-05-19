import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import { useToast } from '../../context/ToastContext'

const seedCoupons = [
  { id: 1, code: 'JANMA15', type: 'Percent', value: '15%', minOrder: '₹999', expiry: '2026-06-30', usageCount: 48, active: true },
  { id: 2, code: 'ROYAL250', type: 'Flat', value: '₹250', minOrder: '₹1999', expiry: '2026-07-15', usageCount: 17, active: true },
  { id: 3, code: 'SEVA10', type: 'Percent', value: '10%', minOrder: '₹499', expiry: '2026-05-31', usageCount: 62, active: false },
]

const defaultForm = {
  code: '',
  type: 'Percent',
  value: '',
  minOrder: '',
  expiry: '',
}

export default function Coupons() {
  const { showToast } = useToast()
  const [couponRows, setCouponRows] = useState(seedCoupons)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState(defaultForm)

  const toggleStatus = (couponId) => {
    setCouponRows((currentRows) =>
      currentRows.map((coupon) =>
        coupon.id === couponId ? { ...coupon, active: !coupon.active } : coupon,
      ),
    )
  }

  const handleCreateCoupon = (event) => {
    event.preventDefault()

    setCouponRows((currentRows) => [
      {
        id: Date.now(),
        code: form.code.toUpperCase(),
        type: form.type,
        value: form.type === 'Percent' ? `${form.value}%` : `₹${form.value}`,
        minOrder: `₹${form.minOrder}`,
        expiry: form.expiry,
        usageCount: 0,
        active: true,
      },
      ...currentRows,
    ])

    setForm(defaultForm)
    setIsModalOpen(false)
    showToast('Coupon created successfully', 'success')
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl text-cream">Coupons</h2>
            <p className="mt-2 text-sm text-muted">Launch offers, monitor usage, and manage active promotions.</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>Create Coupon</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-muted">
            <thead>
              <tr className="border-b border-gold/10 text-xs uppercase tracking-[0.2em] text-muted">
                <th className="pb-4 pr-4 font-medium">Code</th>
                <th className="pb-4 pr-4 font-medium">Type</th>
                <th className="pb-4 pr-4 font-medium">Value</th>
                <th className="pb-4 pr-4 font-medium">Min Order</th>
                <th className="pb-4 pr-4 font-medium">Expiry</th>
                <th className="pb-4 pr-4 font-medium">Usage</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {couponRows.map((coupon) => (
                <tr key={coupon.id} className="border-b border-gold/5 last:border-b-0">
                  <td className="py-4 pr-4 font-semibold text-gold">{coupon.code}</td>
                  <td className="py-4 pr-4">{coupon.type}</td>
                  <td className="py-4 pr-4">{coupon.value}</td>
                  <td className="py-4 pr-4">{coupon.minOrder}</td>
                  <td className="py-4 pr-4">{coupon.expiry}</td>
                  <td className="py-4 pr-4">{coupon.usageCount}</td>
                  <td className="py-4">
                    <button
                      type="button"
                      onClick={() => toggleStatus(coupon.id)}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full border px-1 transition ${coupon.active ? 'border-gold/30 bg-gold/15' : 'border-white/10 bg-white/5'}`}
                    >
                      <span className={`h-6 w-6 rounded-full transition ${coupon.active ? 'translate-x-6 bg-gold' : 'translate-x-0 bg-muted'}`} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Coupon">
        <form className="space-y-4" onSubmit={handleCreateCoupon}>
          <label className="block text-sm text-muted">
            Code
            <input
              required
              type="text"
              value={form.code}
              onChange={(event) => setForm((current) => ({ ...current, code: event.target.value }))}
              className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              Type
              <select
                value={form.type}
                onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              >
                <option>Percent</option>
                <option>Flat</option>
              </select>
            </label>
            <label className="block text-sm text-muted">
              Value
              <input
                required
                type="number"
                min="1"
                value={form.value}
                onChange={(event) => setForm((current) => ({ ...current, value: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              Minimum Order
              <input
                required
                type="number"
                min="0"
                value={form.minOrder}
                onChange={(event) => setForm((current) => ({ ...current, minOrder: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              />
            </label>
            <label className="block text-sm text-muted">
              Expiry
              <input
                required
                type="date"
                value={form.expiry}
                onChange={(event) => setForm((current) => ({ ...current, expiry: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              />
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit">Create</Button>
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
