import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useToast } from '../../context/ToastContext'

export default function Login() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const nextErrors = {}

    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.password.trim() || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    showToast('Logged in successfully', 'success')
    setForm({ email: '', password: '' })
    setErrors({})
  }

  return (
    <div className="page-shell py-12">
      <Card className="mx-auto max-w-md bg-[linear-gradient(145deg,rgba(26,17,48,0.95),rgba(15,10,30,0.9))]">
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="space-y-2 text-center">
            <h1 className="section-title text-3xl">Login</h1>
            <p className="section-copy">Access your account to manage orders and saved details.</p>
          </div>

          <div className="space-y-4">
            <label className="block text-sm text-muted">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/10 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]"
                placeholder="name@example.com"
              />
              {errors.email ? <span className="mt-2 block text-xs text-red-300">{errors.email}</span> : null}
            </label>

            <label className="block text-sm text-muted">
              Password
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-gold/10 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]"
                placeholder="Enter password"
              />
              {errors.password ? <span className="mt-2 block text-xs text-red-300">{errors.password}</span> : null}
            </label>
          </div>

          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
      </Card>
    </div>
  )
}
