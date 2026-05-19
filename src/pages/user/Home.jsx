import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { products } from '../../data/products'
import { useToast } from '../../context/ToastContext'

const categories = [
  {
    title: 'Ladoo Gopal Idols',
    description: 'Sacred murti collections crafted with regal detail and devotional elegance.',
  },
  {
    title: 'Royal Poshak',
    description: 'Festive dresses, silk dhotis, and velvet ensembles for every seva occasion.',
  },
  {
    title: 'Divine Accessories',
    description: 'Mukut, bansuri, malas, singhasan, and jhula sets to complete the shringar.',
  },
]

const testimonials = [
  {
    name: 'Pooja Arora',
    text: 'The detailing on the poshak and accessories feels premium and deeply devotional.',
  },
  {
    name: 'Ananya Sharma',
    text: 'Packaging, finish, and presentation were all beautiful for festive gifting.',
  },
  {
    name: 'Rahul Verma',
    text: 'The idol quality and timely delivery made the whole purchase feel special.',
  },
]

export default function Home() {
  const { showToast } = useToast()
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="space-y-10 pb-10">
      <section className="page-shell">
        <Card className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(200,168,75,0.16),transparent_35%),linear-gradient(135deg,rgba(26,17,48,0.95),rgba(15,10,30,0.92))]">
          <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_center,rgba(123,47,190,0.25),transparent_70%)] lg:block" />
          <div className="relative max-w-3xl space-y-5 py-4">
            <Badge>Royal Midnight Collection</Badge>
            <h1 className="font-cinzel text-4xl leading-tight text-gold drop-shadow-[0_0_18px_rgba(200,168,75,0.35)] sm:text-5xl lg:text-6xl">
              Divine Seva, Royal Grace
            </h1>
            <p className="max-w-2xl text-base text-cream/80 sm:text-lg">
              Discover handcrafted idols, regal poshak, and seva essentials designed to make every darshan feel luminous and complete.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                className="relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/35 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full"
                onClick={() => showToast('Exploring the Royal Midnight collection', 'success')}
              >
                <span className="relative z-10">Explore Collection</span>
              </Button>
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full border border-gold/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-cream transition hover:border-gold/50 hover:bg-gold/10"
              >
                Shop Best Sellers
              </Link>
            </div>
          </div>
        </Card>
      </section>

      <section className="page-shell space-y-5">
        <div className="space-y-2">
          <h2 className="section-title">Seva Categories</h2>
          <p className="section-copy">A curated range for idols, attire, and accessories.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <Card key={category.title} className="bg-white/7 transition duration-300 hover:-translate-y-1 hover:border-gold/30">
              <div className="space-y-3">
                <h3 className="text-2xl text-cream">{category.title}</h3>
                <p className="text-sm text-muted">{category.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="page-shell space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-copy">Handpicked favourites from our royal seva range.</p>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-gold transition hover:text-cream">
            View all products
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`}>
              <Card className="group h-full overflow-hidden p-0 transition duration-300 hover:border-gold/35 hover:shadow-[0_24px_60px_rgba(200,168,75,0.16),inset_0_0_35px_rgba(200,168,75,0.12)]">
                <img src={product.image} alt={product.name} className="h-64 w-full object-cover" />
                <div className="space-y-3 p-5">
                  <Badge>{product.category}</Badge>
                  <h3 className="text-xl text-cream transition group-hover:text-gold">{product.name}</h3>
                  <p className="text-sm text-muted">Sizes: {product.sizes.join(', ')}</p>
                  <p className="text-lg font-semibold text-gold">₹{product.price}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-shell">
        <Card className="bg-[linear-gradient(135deg,rgba(123,47,190,0.22),rgba(200,168,75,0.14),rgba(15,10,30,0.92))] text-center">
          <div className="space-y-3">
            <Badge>Festive Offer</Badge>
            <h2 className="section-title">Get 15% off on complete shringar sets this festive week.</h2>
            <p className="section-copy mx-auto max-w-2xl">
              Combine idols, poshak, and accessories in one order to unlock special seasonal pricing.
            </p>
          </div>
        </Card>
      </section>

      <section className="page-shell space-y-5">
        <div className="space-y-2">
          <h2 className="section-title">What devotees are saying</h2>
          <p className="section-copy">Stories from customers who loved the craftsmanship and seva quality.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="space-y-4">
              <div className="text-gold">★★★★★</div>
              <p className="text-sm leading-7 text-cream/85">“{testimonial.text}”</p>
              <p className="text-sm font-semibold text-gold">{testimonial.name}</p>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-gold/10 bg-adminDark/60">
        <div className="page-shell flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© Shri Gopal Store. Royal seva collections for every sacred celebration.</p>
          <div className="flex gap-4">
            <Link to="/about" className="transition hover:text-gold">About</Link>
            <Link to="/contact" className="transition hover:text-gold">Contact</Link>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="transition hover:text-gold">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
