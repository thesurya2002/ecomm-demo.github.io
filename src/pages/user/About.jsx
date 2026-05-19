import Card from '../../components/ui/Card'

export default function About() {
  return (
    <div className="page-shell space-y-6">
      <div className="space-y-2">
        <h1 className="section-title">About Shri Gopal Store</h1>
        <p className="section-copy">A royal seva store rooted in devotion, artistry, and the heritage of Jaipur.</p>
      </div>

      <Card className="space-y-5">
        <p className="text-sm leading-7 text-cream/85">
          Shri Gopal Store began with a simple wish: to bring beautifully crafted Ladoo Gopal idols, poshak, and accessories into homes that value devotion and detail in equal measure.
        </p>
        <p className="text-sm leading-7 text-cream/85">
          Our roots are in Jaipur, where traditional craftsmanship, textile artistry, and temple culture inspire every collection we curate. From regal velvet dresses to delicate shringar accessories, each piece reflects a balance of bhakti and elegance.
        </p>
        <p className="text-sm leading-7 text-cream/85">
          We continue to serve families, temples, and festive shoppers looking for trusted quality, graceful presentation, and heartfelt customer care.
        </p>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5"
        >
          Chat with us on WhatsApp
        </a>
      </Card>
    </div>
  )
}
