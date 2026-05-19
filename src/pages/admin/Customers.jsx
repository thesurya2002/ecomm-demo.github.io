import { useMemo, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import Card from '../../components/ui/Card'
import { customers } from '../../data/customers'
import { orders } from '../../data/orders'

export default function Customers() {
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const metrics = useMemo(() => {
    const total = customers.length
    const newThisMonth = customers.filter((customer) => customer.joinedDate.startsWith('2026-03')).length
    const repeatBuyers = customers.filter((customer) => customer.ordersCount >= 3).length

    return { total, newThisMonth, repeatBuyers }
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-muted">Total Customers</p>
          <p className="mt-4 text-3xl font-semibold text-gold">{metrics.total}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">New This Month</p>
          <p className="mt-4 text-3xl font-semibold text-purple-300">{metrics.newThisMonth}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Repeat Buyers</p>
          <p className="mt-4 text-3xl font-semibold text-emerald-300">{metrics.repeatBuyers}</p>
        </Card>
      </div>

      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">Customer Directory</h2>
          <p className="mt-2 text-sm text-muted">Track profiles, purchase frequency, and spending patterns.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-muted">
            <thead>
              <tr className="border-b border-gold/10 text-xs uppercase tracking-[0.2em] text-muted">
                <th className="pb-4 pr-4 font-medium">Customer</th>
                <th className="pb-4 pr-4 font-medium">Email</th>
                <th className="pb-4 pr-4 font-medium">Orders</th>
                <th className="pb-4 pr-4 font-medium">Total Spent</th>
                <th className="pb-4 pr-4 font-medium">Joined</th>
                <th className="pb-4 font-medium">Profile</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b border-gold/5 last:border-b-0">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#E0C46A] via-gold to-[#A57B1B] font-semibold text-adminDark">
                        {customer.name
                          .split(' ')
                          .map((segment) => segment[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                      <span className="font-semibold text-cream">{customer.name}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">{customer.email}</td>
                  <td className="py-4 pr-4">{customer.ordersCount}</td>
                  <td className="py-4 pr-4 text-gold">₹{customer.totalSpent}</td>
                  <td className="py-4 pr-4">{customer.joinedDate}</td>
                  <td className="py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCustomer(customer)}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/5 px-3 py-2 text-xs font-semibold text-cream transition hover:border-gold/35 hover:text-gold"
                    >
                      View
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-xl border-l border-gold/15 bg-[linear-gradient(145deg,rgba(10,6,24,0.98),rgba(26,17,48,0.96))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-transform duration-300 ${selectedCustomer ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl text-cream">Customer Profile</h2>
              <p className="mt-2 text-sm text-muted">Profile summary and order history.</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
              className="rounded-full border border-gold/20 bg-white/5 px-3 py-1.5 text-sm font-medium text-muted transition hover:border-gold/40 hover:text-cream"
            >
              Close
            </button>
          </div>

          {selectedCustomer ? (
            <div className="flex-1 space-y-6 overflow-y-auto pr-1">
              <Card className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#E0C46A] via-gold to-[#A57B1B] text-lg font-semibold text-adminDark">
                    {selectedCustomer.name
                      .split(' ')
                      .map((segment) => segment[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-xl text-cream">{selectedCustomer.name}</h3>
                    <p className="text-sm text-muted">{selectedCustomer.email}</p>
                  </div>
                </div>
                <div className="grid gap-3 text-sm text-muted">
                  <p>Phone: {selectedCustomer.phone}</p>
                  <p>Orders: {selectedCustomer.ordersCount}</p>
                  <p>Total Spent: ₹{selectedCustomer.totalSpent}</p>
                  <p>Joined: {selectedCustomer.joinedDate}</p>
                </div>
              </Card>

              <Card className="space-y-4">
                <h3 className="text-xl text-cream">Order History</h3>
                <div className="space-y-3">
                  {orders
                    .filter((order) => order.customerName === selectedCustomer.name)
                    .map((order) => (
                      <div key={order.id} className="rounded-2xl border border-gold/10 bg-background/45 px-4 py-4">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="font-semibold text-cream">{order.id}</p>
                            <p className="mt-1 text-xs text-muted">{order.date}</p>
                          </div>
                          <span className="text-sm font-semibold text-gold">₹{order.amount}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
