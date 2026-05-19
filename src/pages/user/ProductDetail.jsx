import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { products } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function ProductDetail() {
  const { productId } = useParams()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const product = useMemo(
    () => products.find(({ id }) => id === Number(productId)) ?? products[0],
    [productId],
  )

  const relatedProducts = useMemo(
    () => products.filter(({ id, category }) => id !== product.id && category === product.category).slice(0, 4),
    [product],
  )

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)

  const updateQuantity = (direction) => {
    setQuantity((current) => {
      if (direction === 'decrease') {
        return Math.max(1, current - 1)
      }

      return Math.min(10, current + 1)
    })
  }

  const handleAddToCart = () => {
    for (let count = 0; count < quantity; count += 1) {
      addToCart(product.id)
    }

    showToast(`${product.name} (${selectedSize}) added to cart`, 'success')
  }

  return (
    <div className="page-shell space-y-8">
      <Card className="grid gap-6 overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-background/75 p-3 shadow-[inset_0_0_30px_rgba(200,168,75,0.08)]">
          <img src={product.image} alt={product.name} className="h-full min-h-[420px] w-full rounded-[1.5rem] object-cover" />
        </div>

        <div className="space-y-5">
          <Badge>{product.category}</Badge>
          <div className="space-y-3">
            <h1 className="font-cinzel text-4xl leading-tight text-cream">{product.name}</h1>
            <p className="text-3xl font-semibold text-gold">₹{product.price}</p>
            <p className="text-sm leading-7 text-muted">
              Crafted to bring devotional beauty and regal detail to your Ladoo Gopal seva setup.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Select Size</p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${selectedSize === size ? 'border-gold bg-gold/12 text-gold shadow-[0_0_18px_rgba(200,168,75,0.16)]' : 'border-gold/15 bg-white/5 text-cream hover:border-gold/35 hover:text-gold'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Quantity</p>
            <div className="inline-flex items-center gap-4 rounded-full border border-gold/15 bg-white/5 px-3 py-2">
              <button
                type="button"
                onClick={() => updateQuantity('decrease')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-lg text-cream transition hover:border-gold/45 hover:text-gold"
              >
                −
              </button>
              <span className="min-w-8 text-center text-lg font-semibold text-cream">{quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity('increase')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-lg text-cream transition hover:border-gold/45 hover:text-gold"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={handleAddToCart} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(`Check out this product: ${product.name}`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gold/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-cream transition hover:border-gold/45 hover:bg-gold/10"
            >
              Share on WhatsApp
            </a>
          </div>
        </div>
      </Card>

      <section className="space-y-5">
        <div className="space-y-2">
          <h2 className="section-title">Related Products</h2>
          <p className="section-copy">Explore more royal selections from the same category.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {relatedProducts.map((relatedProduct) => (
            <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
              <Card className="group h-full overflow-hidden p-0 transition duration-300 hover:border-gold/35 hover:shadow-[0_24px_60px_rgba(200,168,75,0.16)]">
                <img src={relatedProduct.image} alt={relatedProduct.name} className="h-56 w-full object-cover" />
                <div className="space-y-3 p-5">
                  <Badge>{relatedProduct.category}</Badge>
                  <h3 className="text-xl text-cream transition group-hover:text-gold">{relatedProduct.name}</h3>
                  <p className="text-lg font-semibold text-gold">₹{relatedProduct.price}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
