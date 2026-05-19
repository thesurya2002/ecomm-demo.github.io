import { useMemo, useState } from 'react'
import { Pencil } from 'lucide-react'
import Card from '../../components/ui/Card'
import { products as productSeed } from '../../data/products'

const stockLog = [
  'Inventory synced for Royal Velvet Dress Set (+5 units)',
  'Low stock alert triggered for Silver Plated Singhasan',
  'Bansuri Flute Set adjusted after warehouse count (-2 units)',
  'Mini Jhula Swing Set marked out of stock',
  'Peacock Theme Dress replenishment scheduled for tomorrow',
]

export default function Inventory() {
  const [inventoryRows, setInventoryRows] = useState(productSeed)
  const [editingProductId, setEditingProductId] = useState(null)

  const metrics = useMemo(() => {
    const totalSkus = inventoryRows.length
    const inStock = inventoryRows.filter((product) => product.stock > 10).length
    const lowStock = inventoryRows.filter((product) => product.stock > 0 && product.stock <= 10).length
    const outOfStock = inventoryRows.filter((product) => product.stock === 0).length

    return { totalSkus, inStock, lowStock, outOfStock }
  }, [inventoryRows])

  const updateStock = (productId, nextStock) => {
    setInventoryRows((currentRows) =>
      currentRows.map((product) =>
        product.id === productId ? { ...product, stock: Math.max(0, Number(nextStock) || 0) } : product,
      ),
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-muted">Total SKUs</p>
          <p className="mt-4 text-3xl font-semibold text-gold">{metrics.totalSkus}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">In Stock</p>
          <p className="mt-4 text-3xl font-semibold text-emerald-300">{metrics.inStock}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Low Stock</p>
          <p className="mt-4 text-3xl font-semibold text-amber-300">{metrics.lowStock}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Out of Stock</p>
          <p className="mt-4 text-3xl font-semibold text-red-300">{metrics.outOfStock}</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card className="space-y-5">
          <div>
            <h2 className="text-2xl text-cream">Inventory Table</h2>
            <p className="mt-2 text-sm text-muted">Inline stock editing with visual alerts for critical rows.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-muted">
              <thead>
                <tr className="border-b border-gold/10 text-xs uppercase tracking-[0.2em] text-muted">
                  <th className="pb-4 pr-4 font-medium">Product</th>
                  <th className="pb-4 pr-4 font-medium">Category</th>
                  <th className="pb-4 pr-4 font-medium">Stock</th>
                  <th className="pb-4 font-medium">Edit</th>
                </tr>
              </thead>
              <tbody>
                {inventoryRows.map((product) => {
                  const isLowStock = product.stock > 0 && product.stock <= 10
                  const rowTone = isLowStock ? 'border-l-4 border-red-400 bg-red-500/8' : ''

                  return (
                    <tr key={product.id} className={`border-b border-gold/5 last:border-b-0 ${rowTone}`}>
                      <td className="py-4 pr-4 font-semibold text-cream">{product.name}</td>
                      <td className="py-4 pr-4">{product.category}</td>
                      <td className="py-4 pr-4">
                        {editingProductId === product.id ? (
                          <input
                            type="number"
                            min="0"
                            autoFocus
                            defaultValue={product.stock}
                            onBlur={(event) => {
                              updateStock(product.id, event.target.value)
                              setEditingProductId(null)
                            }}
                            className="w-24 rounded-xl border border-gold/15 bg-background/80 px-3 py-2 text-cream outline-none transition focus:border-gold/40"
                          />
                        ) : (
                          <span className={`${product.stock === 0 ? 'text-red-300' : isLowStock ? 'text-amber-300' : 'text-emerald-300'} font-semibold`}>
                            {product.stock}
                          </span>
                        )}
                      </td>
                      <td className="py-4">
                        <button
                          type="button"
                          onClick={() => setEditingProductId(product.id)}
                          className="inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/5 px-3 py-2 text-xs font-semibold text-cream transition hover:border-gold/35 hover:text-gold"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <h2 className="text-2xl text-cream">Stock Change Log</h2>
            <p className="mt-2 text-sm text-muted">Recent movements and inventory alerts.</p>
          </div>
          <div className="space-y-3">
            {stockLog.map((entry) => (
              <div key={entry} className="rounded-2xl border border-gold/10 bg-background/45 px-4 py-4 text-sm text-cream/85">
                {entry}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
