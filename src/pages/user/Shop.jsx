import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { products } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

const categories = ['All', 'Idols', 'Clothes', 'Accessories']

export default function Shop() {
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    const nextProducts = products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch)

      return matchesCategory && matchesSearch
    })

    if (sortBy === 'price-low') {
      return [...nextProducts].sort((a, b) => a.price - b.price)
    }

    if (sortBy === 'price-high') {
      return [...nextProducts].sort((a, b) => b.price - a.price)
    }

    if (sortBy === 'name') {
      return [...nextProducts].sort((a, b) => a.name.localeCompare(b.name))
    }

    return nextProducts
  }, [search, selectedCategory, sortBy])

  const handleAddToCart = (productId, productName) => {
    addToCart(productId)
    showToast(`${productName} added to cart`, 'success')
  }

  return (
    <div className="page-shell space-y-6">
      <div className="space-y-2">
        <h1 className="section-title">Shop</h1>
        <p className="section-copy">Browse royal idols, poshak, and accessories with filters tailored for your seva needs.</p>
      </div>

      <Card className="space-y-5">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${selectedCategory === category ? 'border-gold bg-gold/12 text-gold shadow-[0_0_18px_rgba(200,168,75,0.16)]' : 'border-gold/15 bg-white/5 text-cream hover:border-gold/35 hover:text-gold'}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search idols, poshak, accessories..."
            className="w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold/40"
          />
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold/40"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => {
          const isOutOfStock = product.stock === 0

          return (
            <Card key={product.id} className="group relative overflow-hidden p-0">
              <div className="relative">
                <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
                {isOutOfStock ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-adminDark/70 backdrop-blur-sm">
                    <span className="rounded-full border border-red-400/30 bg-red-500/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-red-200">
                      Out of Stock
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <Badge>{product.category}</Badge>
                  <span className="text-lg font-semibold text-gold">₹{product.price}</span>
                </div>

                <div>
                  <Link to={`/product/${product.id}`} className="text-2xl text-cream transition group-hover:text-gold">
                    {product.name}
                  </Link>
                  <p className="mt-2 text-sm text-muted">Sizes: {product.sizes.join(', ')}</p>
                  <p className="mt-1 text-sm text-muted">Stock: {product.stock}</p>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1" onClick={() => handleAddToCart(product.id, product.name)} disabled={isOutOfStock}>
                    {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
                  </Button>
                  <Link
                    to={`/product/${product.id}`}
                    className="inline-flex items-center justify-center rounded-full border border-gold/25 px-4 py-2.5 text-sm font-semibold text-cream transition hover:border-gold/45 hover:bg-gold/10"
                  >
                    View
                  </Link>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
