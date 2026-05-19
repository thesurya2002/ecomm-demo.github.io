import { Link, useLocation } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'

export default function Success() {
  const location = useLocation()
  const orderId = location.state?.orderId ?? 'SGS-1088'

  return (
    <div className="page-shell">
      <Card className="mx-auto max-w-2xl text-center">
        <div className="space-y-5">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-gold/20 bg-gold/10 shadow-[0_0_30px_rgba(200,168,75,0.2)]">
            <div className="success-checkmark h-10 w-6 rotate-45 border-b-[4px] border-r-[4px] border-gold" />
          </div>
          <Badge>Order Confirmed</Badge>
          <h1 className="section-title">Thank you for choosing Shri Gopal Store.</h1>
          <p className="section-copy mx-auto max-w-xl">
            Your order has been placed successfully and is now being prepared with devotional care.
          </p>
          <div className="rounded-2xl border border-gold/10 bg-background/55 px-4 py-3 text-sm text-muted">
            Order ID: <span className="font-semibold text-gold">{orderId}</span>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#E0C46A] via-gold to-[#A57B1B] px-5 py-3 text-sm font-semibold text-adminDark shadow-[0_12px_30px_rgba(200,168,75,0.35)] transition hover:-translate-y-0.5"
          >
            Continue Shopping
          </Link>
        </div>
      </Card>
    </div>
  )
}
