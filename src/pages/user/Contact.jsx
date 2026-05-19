import Card from '../../components/ui/Card'

export default function Contact() {
  return (
    <div className="page-shell space-y-6">
      <div className="space-y-2">
        <h1 className="section-title">Contact</h1>
        <p className="section-copy">Reach out for product help, bulk orders, or custom seva requests.</p>
      </div>
      <Card className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h2 className="text-2xl text-cream">Store Support</h2>
            <p className="mt-2 text-sm text-muted">Phone: +91 98765 43210</p>
            <p className="mt-1 text-sm text-muted">Email: support@shrigopalstore.com</p>
          </div>
          <div>
            <h2 className="text-2xl text-cream">Visit Hours</h2>
            <p className="mt-2 text-sm text-muted">Mon - Sat: 10:00 AM to 8:00 PM</p>
            <p className="mt-1 text-sm text-muted">Sun: 11:00 AM to 6:00 PM</p>
          </div>
        </div>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5"
        >
          Chat on WhatsApp
        </a>
      </Card>
    </div>
  )
}
