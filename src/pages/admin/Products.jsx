import { useMemo, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import { products as productSeed } from '../../data/products'

const defaultForm = {
  name: '',
  category: 'Idols',
  price: '',
  stock: '',
  image: '',
  sizeInput: '',
  sizes: [],
}

export default function Products() {
  const [search, setSearch] = useState('')
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(defaultForm)
  const [productRows, setProductRows] = useState(
    productSeed.map((product) => ({
      ...product,
      enabled: product.stock > 0,
    })),
  )

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    if (!normalizedSearch) {
      return productRows
    }

    return productRows.filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch),
    )
  }, [productRows, search])

  const toggleStatus = (productId) => {
    setProductRows((currentRows) =>
      currentRows.map((product) =>
        product.id === productId ? { ...product, enabled: !product.enabled } : product,
      ),
    )
  }

  const addSizeChip = () => {
    if (!form.sizeInput.trim()) {
      return
    }

    setForm((current) => ({
      ...current,
      sizes: current.sizes.includes(current.sizeInput.trim())
        ? current.sizes
        : [...current.sizes, current.sizeInput.trim()],
      sizeInput: '',
    }))
  }

  const removeSizeChip = (size) => {
    setForm((current) => ({
      ...current,
      sizes: current.sizes.filter((currentSize) => currentSize !== size),
    }))
  }

  const handleAddProduct = (event) => {
    event.preventDefault()

    const nextProduct = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image,
      sizes: form.sizes,
      enabled: true,
    }

    setProductRows((currentRows) => [nextProduct, ...currentRows])
    setForm(defaultForm)
    setIsPanelOpen(false)
  }

  const deleteProduct = () => {
    if (!deleteTarget) {
      return
    }

    setProductRows((currentRows) => currentRows.filter((product) => product.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl text-cream">Product Inventory</h2>
            <p className="mt-2 text-sm text-muted">Search and manage the full Shri Gopal Store catalog.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by product or category"
              className="w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold/40 lg:w-80"
            />
            <Button onClick={() => setIsPanelOpen(true)}>
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-muted">
            <thead>
              <tr className="border-b border-gold/10 text-xs uppercase tracking-[0.2em] text-muted">
                <th className="pb-4 pr-4 font-medium">Product</th>
                <th className="pb-4 pr-4 font-medium">Category</th>
                <th className="pb-4 pr-4 font-medium">Price</th>
                <th className="pb-4 pr-4 font-medium">Stock</th>
                <th className="pb-4 pr-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const stockTone =
                  product.stock === 0
                    ? 'text-red-300'
                    : product.stock <= 10
                      ? 'text-amber-300'
                      : 'text-emerald-300'

                return (
                  <tr key={product.id} className="border-b border-gold/5 last:border-b-0">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="h-12 w-12 rounded-2xl border border-gold/10 object-cover" />
                        <span className="font-semibold text-cream">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 pr-4">{product.category}</td>
                    <td className="py-4 pr-4 text-gold">₹{product.price}</td>
                    <td className={`py-4 pr-4 font-medium ${stockTone}`}>{product.stock}</td>
                    <td className="py-4 pr-4">
                      <button
                        type="button"
                        onClick={() => toggleStatus(product.id)}
                        className={`relative inline-flex h-8 w-14 items-center rounded-full border px-1 transition ${product.enabled ? 'border-gold/30 bg-gold/15' : 'border-white/10 bg-white/5'}`}
                      >
                        <span
                          className={`h-6 w-6 rounded-full transition ${product.enabled ? 'translate-x-6 bg-gold' : 'translate-x-0 bg-muted'}`}
                        />
                      </button>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3 text-muted">
                        <button type="button" className="transition hover:text-gold" aria-label={`Edit ${product.name}`}>
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          className="transition hover:text-red-300"
                          aria-label={`Delete ${product.name}`}
                          onClick={() => setDeleteTarget(product)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-xl border-l border-gold/15 bg-[linear-gradient(145deg,rgba(10,6,24,0.98),rgba(26,17,48,0.96))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-transform duration-300 ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl text-cream">Add Product</h2>
              <p className="mt-2 text-sm text-muted">Create a new catalog item with image and size options.</p>
            </div>
            <button
              type="button"
              onClick={() => setIsPanelOpen(false)}
              className="rounded-full border border-gold/20 bg-white/5 px-3 py-1.5 text-sm font-medium text-muted transition hover:border-gold/40 hover:text-cream"
            >
              Close
            </button>
          </div>

          <form className="flex flex-1 flex-col gap-4 overflow-y-auto pr-1" onSubmit={handleAddProduct}>
            <label className="text-sm text-muted">
              Product Name
              <input
                required
                type="text"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-muted">
                Category
                <select
                  value={form.category}
                  onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                >
                  <option>Idols</option>
                  <option>Clothes</option>
                  <option>Accessories</option>
                </select>
              </label>

              <label className="text-sm text-muted">
                Price
                <input
                  required
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                />
              </label>
            </div>

            <label className="text-sm text-muted">
              Stock
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              />
            </label>

            <label className="text-sm text-muted">
              Image URL
              <input
                required
                type="url"
                value={form.image}
                onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
              />
            </label>

            <div className="space-y-3">
              <label className="text-sm text-muted">
                Add Size
                <div className="mt-2 flex gap-3">
                  <input
                    type="text"
                    value={form.sizeInput}
                    onChange={(event) => setForm((current) => ({ ...current, sizeInput: event.target.value }))}
                    className="w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                    placeholder="e.g. 5 inch"
                  />
                  <Button type="button" variant="secondary" onClick={addSizeChip}>
                    Add
                  </Button>
                </div>
              </label>
              <div className="flex flex-wrap gap-2">
                {form.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => removeSizeChip(size)}
                    className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:bg-red-500/15 hover:text-red-200"
                  >
                    {size} ×
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto flex gap-3 pt-4">
              <Button type="submit">Save Product</Button>
              <Button type="button" variant="ghost" onClick={() => setIsPanelOpen(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>

      <Modal isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Delete Product">
        <div className="space-y-5">
          <p className="text-sm text-muted">
            Are you sure you want to delete <span className="font-semibold text-cream">{deleteTarget?.name}</span>? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button variant="danger" onClick={deleteProduct}>
              Delete Product
            </Button>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
