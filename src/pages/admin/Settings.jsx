import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useToast } from '../../context/ToastContext'

export default function Settings() {
  const { showToast } = useToast()

  const handleSave = (section) => {
    showToast(`${section} saved successfully`, 'success')
  }

  const inputClassName =
    'mt-2 w-full rounded-2xl border border-gold/15 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]'

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">Store Info</h2>
          <p className="mt-2 text-sm text-muted">Update the visible business details for the storefront.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-muted">
            Store Name
            <input className={inputClassName} defaultValue="Shri Gopal Store" />
          </label>
          <label className="text-sm text-muted">
            Email
            <input className={inputClassName} defaultValue="support@shrigopalstore.com" />
          </label>
        </div>
        <Button onClick={() => handleSave('Store Info')}>Save Store Info</Button>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">WhatsApp Number</h2>
          <p className="mt-2 text-sm text-muted">Control the support number used across the storefront and CTAs.</p>
        </div>
        <label className="text-sm text-muted">
          WhatsApp Number
          <input className={inputClassName} defaultValue="919876543210" />
        </label>
        <Button onClick={() => handleSave('WhatsApp Number')}>Save WhatsApp Number</Button>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">Social Links</h2>
          <p className="mt-2 text-sm text-muted">Manage the primary social destinations linked from the brand.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-muted">
            Instagram
            <input className={inputClassName} defaultValue="https://instagram.com/shrigopalstore" />
          </label>
          <label className="text-sm text-muted">
            Facebook
            <input className={inputClassName} defaultValue="https://facebook.com/shrigopalstore" />
          </label>
          <label className="text-sm text-muted md:col-span-2">
            YouTube
            <input className={inputClassName} defaultValue="https://youtube.com/@shrigopalstore" />
          </label>
        </div>
        <Button onClick={() => handleSave('Social Links')}>Save Social Links</Button>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-2xl text-cream">Notifications</h2>
          <p className="mt-2 text-sm text-muted">Control email and WhatsApp alerts for operations.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-muted">
            Alert Email
            <input className={inputClassName} defaultValue="admin@shrigopalstore.com" />
          </label>
          <label className="text-sm text-muted">
            Ops Number
            <input className={inputClassName} defaultValue="+91 98765 40000" />
          </label>
        </div>
        <Button onClick={() => handleSave('Notifications')}>Save Notifications</Button>
      </Card>
    </div>
  )
}
