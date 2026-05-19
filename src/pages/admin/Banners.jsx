import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import Card from '../../components/ui/Card'

const seedBanners = [
  { id: 1, title: 'Janmashtami Hero Banner', order: 1, active: true, image: 'https://placehold.co/1200x700/1A1130/C8A84B?text=Janmashtami+Banner' },
  { id: 2, title: 'Royal Poshak Promo', order: 2, active: true, image: 'https://placehold.co/1200x700/1A1130/C8A84B?text=Royal+Poshak' },
  { id: 3, title: 'Accessories Showcase', order: 3, active: false, image: 'https://placehold.co/1200x700/1A1130/C8A84B?text=Accessories+Showcase' },
]

export default function Banners() {
  const [banners, setBanners] = useState(seedBanners)

  const toggleBanner = (bannerId) => {
    setBanners((currentRows) =>
      currentRows.map((banner) =>
        banner.id === bannerId ? { ...banner, active: !banner.active } : banner,
      ),
    )
  }

  const deleteBanner = (bannerId) => {
    setBanners((currentRows) => currentRows.filter((banner) => banner.id !== bannerId))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-cream">Banner Management</h2>
        <p className="mt-2 text-sm text-muted">Arrange homepage visuals and promotional placements.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {banners.map((banner) => (
          <Card key={banner.id} className="space-y-4 overflow-hidden p-0">
            <img src={banner.image} alt={banner.title} className="h-52 w-full object-cover" />
            <div className="space-y-4 p-5">
              <div>
                <h3 className="text-xl text-cream">{banner.title}</h3>
                <p className="mt-2 text-sm text-muted">Display order: {banner.order}</p>
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => toggleBanner(banner.id)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full border px-1 transition ${banner.active ? 'border-gold/30 bg-gold/15' : 'border-white/10 bg-white/5'}`}
                >
                  <span className={`h-6 w-6 rounded-full transition ${banner.active ? 'translate-x-6 bg-gold' : 'translate-x-0 bg-muted'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => deleteBanner(banner.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-200 transition hover:border-red-400/40"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
