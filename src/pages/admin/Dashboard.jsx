import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import { orders } from '../../data/orders'
import { products } from '../../data/products'

const revenueData = [
  { month: 'Jan', revenue: 118000 },
  { month: 'Feb', revenue: 152000 },
  { month: 'Mar', revenue: 164500 },
  { month: 'Apr', revenue: 189300 },
  { month: 'May', revenue: 224100 },
  { month: 'Jun', revenue: 245800 },
]

const orderCategoryData = [
  { name: 'Idols', value: 42, color: '#C8A84B' },
  { name: 'Clothes', value: 58, color: '#7B2FBE' },
  { name: 'Accessories', value: 48, color: '#5AA9FF' },
]

const topProducts = [
  { name: 'Ladoo Gopal Idol - Brass Finish', sales: 38 },
  { name: 'Royal Velvet Dress Set', sales: 31 },
  { name: 'Mor Mukut Crown', sales: 28 },
  { name: 'Festive Zari Poshak', sales: 22 },
]

const statCards = [
  {
    label: 'Revenue',
    value: '₹2,45,800',
    accent: 'text-gold',
    glow: 'shadow-[0_24px_60px_rgba(200,168,75,0.18)]',
  },
  {
    label: 'Orders',
    value: '148',
    accent: 'text-purple-300',
    glow: 'shadow-[0_24px_60px_rgba(123,47,190,0.18)]',
  },
  {
    label: 'Products',
    value: String(products.length),
    accent: 'text-sky-300',
    glow: 'shadow-[0_24px_60px_rgba(90,169,255,0.18)]',
  },
  {
    label: 'Low Stock',
    value: '1',
    accent: 'text-red-300',
    glow: 'shadow-[0_24px_60px_rgba(239,68,68,0.18)]',
    pulse: true,
  },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <Card key={card.label} className={`${card.glow} ${card.pulse ? 'animate-pulse' : ''}`}>
            <p className="text-sm text-muted">{card.label}</p>
            <p className={`mt-4 text-3xl font-semibold ${card.accent}`}>{card.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <Card className="space-y-5">
          <div>
            <h2 className="text-2xl text-cream">Revenue Trend</h2>
            <p className="mt-2 text-sm text-muted">Six-month revenue growth on the Royal Midnight dashboard.</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C8A84B" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#C8A84B" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#8A7A9B" tickLine={false} axisLine={false} />
                <YAxis stroke="#8A7A9B" tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    background: '#1A1130',
                    border: '1px solid rgba(200,168,75,0.18)',
                    borderRadius: '16px',
                    color: '#F0E6D3',
                  }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#C8A84B" strokeWidth={3} fill="url(#revenueGlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <h2 className="text-2xl text-cream">Orders by Category</h2>
            <p className="mt-2 text-sm text-muted">Distribution across idols, clothes, and accessories.</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderCategoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={105}
                  paddingAngle={4}
                >
                  {orderCategoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#1A1130',
                    border: '1px solid rgba(200,168,75,0.18)',
                    borderRadius: '16px',
                    color: '#F0E6D3',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-3">
            {orderCategoryData.map((category) => (
              <div key={category.name} className="flex items-center justify-between rounded-2xl border border-gold/10 bg-background/45 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: category.color }} />
                  <span className="text-sm text-cream">{category.name}</span>
                </div>
                <span className="text-sm font-semibold text-gold">{category.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card className="space-y-5 overflow-hidden">
          <div>
            <h2 className="text-2xl text-cream">Recent Orders</h2>
            <p className="mt-2 text-sm text-muted">Latest transactions with status visibility for the team.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-muted">
              <thead>
                <tr className="border-b border-gold/10 text-xs uppercase tracking-[0.2em] text-muted">
                  <th className="pb-4 pr-4 font-medium">Order</th>
                  <th className="pb-4 pr-4 font-medium">Customer</th>
                  <th className="pb-4 pr-4 font-medium">Amount</th>
                  <th className="pb-4 pr-4 font-medium">Date</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="border-b border-gold/5 last:border-b-0">
                    <td className="py-4 pr-4 font-semibold text-cream">{order.id}</td>
                    <td className="py-4 pr-4">{order.customerName}</td>
                    <td className="py-4 pr-4 text-gold">₹{order.amount}</td>
                    <td className="py-4 pr-4">{order.date}</td>
                    <td className="py-4">
                      <Badge variant={order.status.toLowerCase()}>{order.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <h2 className="text-2xl text-cream">Top Selling Products</h2>
            <p className="mt-2 text-sm text-muted">Fast movers ranked by recent sales volume.</p>
          </div>
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center gap-4 rounded-2xl border border-gold/10 bg-background/45 px-4 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/12 text-sm font-semibold text-gold">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-cream">{product.name}</p>
                  <p className="mt-1 text-xs text-muted">{product.sales} units sold</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
