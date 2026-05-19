import { useMemo, useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { products } from '../../data/products'
import { useToast } from '../../context/ToastContext'

const tabs = ['Products SEO', 'Pages SEO']

const pageSeed = [
  { id: 'home', name: 'Homepage', score: 92, metaTitle: 'Shri Gopal Store | Divine Seva Collection', description: 'Explore premium idols, poshak, and accessories for Ladoo Gopal seva.', keywords: ['ladoo gopal', 'seva store'], ogImage: 'https://placehold.co/1200x630/1A1130/C8A84B?text=Homepage+OG', canonicalUrl: 'https://shrigopalstore.com/' },
  { id: 'shop', name: 'Shop Page', score: 76, metaTitle: 'Shop Royal Seva Essentials', description: 'Browse idols, royal dresses, and accessories in one collection.', keywords: ['shop idols', 'gopal clothes'], ogImage: 'https://placehold.co/1200x630/1A1130/C8A84B?text=Shop+OG', canonicalUrl: 'https://shrigopalstore.com/shop' },
  { id: 'about', name: 'About Page', score: 61, metaTitle: 'About Shri Gopal Store', description: 'Discover our Jaipur roots and handcrafted devotional approach.', keywords: ['jaipur seva store', 'about shri gopal'], ogImage: 'https://placehold.co/1200x630/1A1130/C8A84B?text=About+OG', canonicalUrl: 'https://shrigopalstore.com/about' },
]

const productSeed = products.slice(0, 6).map((product, index) => ({
  id: product.id,
  name: product.name,
  score: [88, 74, 59, 91, 66, 79][index],
  metaTitle: `${product.name} | Shri Gopal Store`,
  description: `Buy ${product.name} with royal midnight presentation and secure delivery.`,
  keywords: [product.category.toLowerCase(), product.name.toLowerCase()],
  ogImage: product.image,
  canonicalUrl: `https://shrigopalstore.com/product/${product.id}`,
}))

const scoreTone = (score) => {
  if (score >= 80) return 'border-emerald-400/30 text-emerald-300'
  if (score >= 65) return 'border-amber-400/30 text-amber-300'
  return 'border-red-400/30 text-red-300'
}

export default function SEO() {
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState('Products SEO')
  const [expandedId, setExpandedId] = useState(null)
  const [productSeo, setProductSeo] = useState(productSeed)
  const [pageSeo, setPageSeo] = useState(pageSeed)
  const [keywordInput, setKeywordInput] = useState({})

  const activeItems = useMemo(() => (activeTab === 'Products SEO' ? productSeo : pageSeo), [activeTab, pageSeo, productSeo])

  const updateRows = (id, field, value) => {
    const updater = (rows) => rows.map((item) => (item.id === id ? { ...item, [field]: value } : item))

    if (activeTab === 'Products SEO') {
      setProductSeo(updater)
      return
    }

    setPageSeo(updater)
  }

  const addKeyword = (id) => {
    const nextKeyword = keywordInput[id]?.trim()

    if (!nextKeyword) {
      return
    }

    const updateKeywords = (rows) =>
      rows.map((item) =>
        item.id === id && !item.keywords.includes(nextKeyword)
          ? { ...item, keywords: [...item.keywords, nextKeyword] }
          : item,
      )

    if (activeTab === 'Products SEO') {
      setProductSeo(updateKeywords)
    } else {
      setPageSeo(updateKeywords)
    }

    setKeywordInput((current) => ({ ...current, [id]: '' }))
  }

  const removeKeyword = (id, keyword) => {
    const updateKeywords = (rows) =>
      rows.map((item) =>
        item.id === id ? { ...item, keywords: item.keywords.filter((entry) => entry !== keyword) } : item,
      )

    if (activeTab === 'Products SEO') {
      setProductSeo(updateKeywords)
    } else {
      setPageSeo(updateKeywords)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">SEO Management</h2>
          <p className="mt-2 text-sm text-muted">Optimize metadata, keywords, and social previews across products and pages.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab)
                setExpandedId(null)
              }}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${activeTab === tab ? 'border-gold bg-gold/12 text-gold shadow-[0_0_18px_rgba(200,168,75,0.14)]' : 'border-gold/15 bg-white/5 text-cream hover:border-gold/35 hover:text-gold'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {activeItems.map((item) => (
            <Card key={item.id} className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl text-cream">{item.name}</h3>
                  <p className="mt-2 text-sm text-muted">Meta title and discoverability overview.</p>
                </div>
                <div className={`flex h-16 w-16 items-center justify-center rounded-full border text-lg font-semibold ${scoreTone(item.score)}`}>
                  {item.score}
                </div>
              </div>

              <Button variant="ghost" onClick={() => setExpandedId((current) => (current === item.id ? null : item.id))}>
                {expandedId === item.id ? 'Collapse' : 'Edit SEO'}
              </Button>

              {expandedId === item.id ? (
                <div className="space-y-4 rounded-[1.75rem] border border-gold/10 bg-background/45 p-4">
                  <label className="block text-sm text-muted">
                    Meta Title
                    <input
                      type="text"
                      value={item.metaTitle}
                      onChange={(event) => updateRows(item.id, 'metaTitle', event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                    />
                  </label>

                  <label className="block text-sm text-muted">
                    Meta Description
                    <textarea
                      rows="3"
                      value={item.description}
                      onChange={(event) => updateRows(item.id, 'description', event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                    />
                  </label>

                  <div className="space-y-3">
                    <label className="block text-sm text-muted">
                      Keywords
                      <div className="mt-2 flex gap-3">
                        <input
                          type="text"
                          value={keywordInput[item.id] ?? ''}
                          onChange={(event) => setKeywordInput((current) => ({ ...current, [item.id]: event.target.value }))}
                          className="w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                          placeholder="Add keyword"
                        />
                        <Button type="button" variant="secondary" onClick={() => addKeyword(item.id)}>
                          Add
                        </Button>
                      </div>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {item.keywords.map((keyword) => (
                        <button
                          key={keyword}
                          type="button"
                          onClick={() => removeKeyword(item.id, keyword)}
                          className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:bg-red-500/15 hover:text-red-200"
                        >
                          {keyword} ×
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block text-sm text-muted">
                    OG Image
                    <input
                      type="url"
                      value={item.ogImage}
                      onChange={(event) => updateRows(item.id, 'ogImage', event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                    />
                  </label>

                  <label className="block text-sm text-muted">
                    Canonical URL
                    <input
                      type="url"
                      value={item.canonicalUrl}
                      onChange={(event) => updateRows(item.id, 'canonicalUrl', event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold/40"
                    />
                  </label>

                  <Button onClick={() => showToast(`${item.name} SEO saved`, 'success')}>Save SEO</Button>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </Card>
    </div>
  )
}
