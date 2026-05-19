import { useMemo, useState } from 'react'
import { ChevronRight, Eye } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { orders as orderSeed } from '../../data/orders'

const statusTabs = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const statusTimeline = {
  Pending: ['Order placed', 'Awaiting confirmation', 'Packaging queue'],
  Processing: ['Order placed', 'Payment confirmed', 'Preparing shipment'],
  Shipped: ['Order placed', 'Packed', 'Handed to courier'],
  Delivered: ['Order placed', 'Dispatched', 'Delivered successfully'],
  Cancelled: ['Order placed', 'Cancellation requested', 'Order cancelled'],
}

export default function Orders() {
  const [activeTab, setActiveTab] = useState('All')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [orderRows, setOrderRows] = useState(orderSeed)

  const counts = useMemo(
    () =>
      statusTabs.reduce(
        (accumulator, tab) => ({
          ...accumulator,
          [tab]: tab === 'All' ? orderRows.length : orderRows.filter((order) => order.status === tab).length,
        }),
        {},
      ),
    [orderRows],
  )

  const visibleOrders = useMemo(() => {
    if (activeTab === 'All') {
      return orderRows
    }

    return orderRows.filter((order) => order.status === activeTab)
  }, [activeTab, orderRows])

  const updateOrderStatus = (orderId, nextStatus) => {
    setOrderRows((currentRows) =>
      currentRows.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order)),
    )
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">Order Management</h2>
          <p className="mt-2 text-sm text-muted">Track the full journey from payment to delivery.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${activeTab === tab ? 'border-gold bg-gold/12 text-gold shadow-[0_0_18px_rgba(200,168,75,0.14)]' : 'border-gold/15 bg-white/5 text-cream hover:border-gold/35 hover:text-gold'}`}
            >
              {tab}
              <span className="rounded-full bg-adminDark/70 px-2 py-0.5 text-xs text-muted">{counts[tab]}</span>
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-muted">
            <thead>
              <tr className="border-b border-gold/10 text-xs uppercase tracking-[0.2em] text-muted">
                <th className="pb-4 pr-4 font-medium">Order</th>
                <th className="pb-4 pr-4 font-medium">Customer</th>
                <th className="pb-4 pr-4 font-medium">Amount</th>
                <th className="pb-4 pr-4 font-medium">Payment</th>
                <th className="pb-4 pr-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => (
                <tr key={order.id} className="border-b border-gold/5 last:border-b-0">
                  <td className="py-4 pr-4 font-semibold text-cream">{order.id}</td>
                  <td className="py-4 pr-4">{order.customerName}</td>
                  <td className="py-4 pr-4 text-gold">₹{order.amount}</td>
                  <td className="py-4 pr-4">
                    <span className="rounded-full border border-purple/20 bg-purple/10 px-3 py-1 text-xs font-medium text-purple-200">
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="py-4 pr-4">
                    <select
                      value={order.status}
                      onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                      className="rounded-full border border-gold/15 bg-background/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cream outline-none transition focus:border-gold/40"
                    >
                      {statusTabs.filter((tab) => tab !== 'All').map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/5 px-3 py-2 text-xs font-semibold text-cream transition hover:border-gold/35 hover:text-gold"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-xl border-l border-gold/15 bg-[linear-gradient(145deg,rgba(10,6,24,0.98),rgba(26,17,48,0.96))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-transform duration-300 ${selectedOrder ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl text-cream">Order Details</h2>
              <p className="mt-2 text-sm text-muted">Customer info, items, address, and fulfillment timeline.</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="rounded-full border border-gold/20 bg-white/5 px-3 py-1.5 text-sm font-medium text-muted transition hover:border-gold/40 hover:text-cream"
            >
              Close
            </button>
          </div>

          {selectedOrder ? (
            <div className="flex-1 space-y-6 overflow-y-auto pr-1">
              <Card className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Customer</p>
                <h3 className="text-xl text-cream">{selectedOrder.customerName}</h3>
                <p className="text-sm text-muted">Payment: {selectedOrder.paymentMethod}</p>
                <p className="text-sm text-muted">Address: C-Scheme, Jaipur, Rajasthan</p>
              </Card>

              <Card className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Items</p>
                <div className="space-y-3">
                  {Array.from({ length: selectedOrder.items }).map((_, index) => (
                    <div key={`${selectedOrder.id}-${index}`} className="flex items-center justify-between rounded-2xl border border-gold/10 bg-background/50 px-4 py-3">
                      <span className="text-sm text-cream">Seva item #{index + 1}</span>
                      <ChevronRight className="h-4 w-4 text-muted" />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Status Timeline</p>
                <div className="space-y-4">
                  {(statusTimeline[selectedOrder.status] ?? []).map((step, index) => (
                    <div key={step} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="h-3 w-3 rounded-full bg-gold" />
                        {index !== (statusTimeline[selectedOrder.status] ?? []).length - 1 ? <span className="mt-1 h-full w-px bg-gold/20" /> : null}
                      </div>
                      <div className="pb-2">
                        <p className="text-sm font-semibold text-cream">{step}</p>
                        <p className="mt-1 text-xs text-muted">Updated for order {selectedOrder.id}</p>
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
