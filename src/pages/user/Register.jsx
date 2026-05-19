import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useToast } from '../../context/ToastContext'

export default function Register() {
  const { showToast } = useToast()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const nextErrors = {}

    if (!form.firstName.trim()) {
      nextErrors.firstName = 'First name is required.'
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = 'Last name is required.'
    }

    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.password.trim() || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    showToast('Account created successfully', 'success')
    setForm({ firstName: '', lastName: '', email: '', password: '' })
    setErrors({})
  }

  return (
    <div className="page-shell py-12">
      <Card className="mx-auto max-w-xl bg-[linear-gradient(145deg,rgba(26,17,48,0.95),rgba(15,10,30,0.9))]">
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="space-y-2 text-center">
            <h1 className="section-title text-3xl">Register</h1>
            <p className="section-copy">Create an account for faster checkout and order tracking.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-muted">
              First Name
              <input
                type="text"
                value={form.firstName}
                onChange={(event) => handleChange('firstName', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gold/10 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]"
                placeholder="First name"
              />
              {errors.firstName ? <span className="mt-2 block text-xs text-red-300">{errors.firstName}</span> : null}
            </label>

            <label className="block text-sm text-muted">
              Last Name
              <input
                type="text"
                value={form.lastName}
                onChange={(event) => handleChange('lastName', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gold/10 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]"
                placeholder="Last name"
              />
              {errors.lastName ? <span className="mt-2 block text-xs text-red-300">{errors.lastName}</span> : null}
            </label>

            <label className="block text-sm text-muted md:col-span-2">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => handleChange('email', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gold/10 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]"
                placeholder="name@example.com"
              />
              {errors.email ? <span className="mt-2 block text-xs text-red-300">{errors.email}</span> : null}
            </label>

            <label className="block text-sm text-muted md:col-span-2">
              Password
              <input
                type="password"
                value={form.password}
                onChange={(event) => handleChange('password', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gold/10 bg-background/80 px-4 py-3 text-cream outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,168,75,0.12)]"
                placeholder="Create password"
              />
              {errors.password ? <span className="mt-2 block text-xs text-red-300">{errors.password}</span> : null}
            </label>
          </div>

          <Button type="submit">Create Account</Button>
        </form>
      </Card>
    </div>
  )
}
