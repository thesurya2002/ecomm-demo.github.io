import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function Cart() {
  const navigate = useNavigate()
  const { items, total, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart()
  const { showToast } = useToast()
  const [couponCode, setCouponCode] = useState('')
  const [activeDiscount, setActiveDiscount] = useState(0)

  const discountAmount = useMemo(() => Math.round(total * activeDiscount), [activeDiscount, total])
  const finalTotal = Math.max(total - discountAmount, 0)

  const applyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'JANMA15') {
      setActiveDiscount(0.15)
      showToast('JANMA15 applied for 15% off', 'success')
      return
    }

    setActiveDiscount(0)
    showToast('Invalid coupon code', 'error')
  }

  const handleCheckout = () => {
    const orderId = `SGS-${Math.floor(1000 + Math.random() * 9000)}`
    clearCart()
    navigate('/success', { state: { orderId } })
  }

  return (
    <div className="page-shell space-y-6">
      <div className="space-y-2">
        <h1 className="section-title">Cart</h1>
        <p className="section-copy">Review your selected seva essentials before checkout.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="space-y-4">
          {items.length === 0 ? (
            <p className="text-sm text-muted">Your cart is currently empty.</p>
          ) : (
            items.map(({ productId, product, quantity, lineTotal }) => (
              <div
                key={productId}
                className="flex flex-col gap-4 rounded-[1.75rem] border border-gold/10 bg-background/60 p-4 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex items-center gap-4">
                  <img src={product?.image} alt={product?.name} className="h-24 w-24 rounded-2xl border border-gold/15 object-cover" />
                  <div>
                    <h2 className="text-xl text-cream">{product?.name}</h2>
                    <p className="mt-1 text-sm text-muted">Selected size options: {product?.sizes.join(', ')}</p>
                    <p className="mt-2 font-semibold text-gold">₹{lineTotal}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-3 rounded-full border border-gold/15 bg-white/5 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(productId)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 text-lg text-cream transition hover:border-gold/45 hover:text-gold"
                    >
                      −
                    </button>
                    <span className="min-w-6 text-center text-base font-semibold text-cream">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(productId)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 text-lg text-cream transition hover:border-gold/45 hover:text-gold"
                    >
                      +
                    </button>
                  </div>

                  <Button variant="ghost" onClick={() => removeFromCart(productId)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))
          )}
        </Card>

        <Card className="space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl text-cream">Price Summary</h2>
            <p className="text-sm text-muted">Use coupon code JANMA15 to unlock your festive discount.</p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={couponCode}
              onChange={(event) => setCouponCode(event.target.value)}
              placeholder="Enter coupon"
              className="w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold/45"
            />
            <Button variant="secondary" onClick={applyCoupon}>
              Apply
            </Button>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-gold/10 bg-background/50 p-4 text-sm text-muted">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="text-cream">₹{total}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Discount</span>
              <span className="text-gold">- ₹{discountAmount}</span>
            </div>
            <div className="flex items-center justify-between border-t border-gold/10 pt-3 text-base font-semibold">
              <span className="text-cream">Total</span>
              <span className="text-gold">₹{finalTotal}</span>
            </div>
          </div>

          <Button className="w-full" onClick={handleCheckout} disabled={items.length === 0}>
            Checkout
          </Button>
        </Card>
      </div>
    </div>
  )
}
