'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Background } from '@/components/background'
import Link from 'next/link'

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: { 'Content-Type': 'application/json' },
    })
    setLoading(false)
    if (res.ok) router.push('/login')
    else {
      const data = await res.json()
      setError(data.error || 'Terjadi kesalahan')
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-10 py-20">
      <Background />
      <div className="w-full max-w-[420px]">
        <div className="mb-10 text-center animate-reveal-up">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-a/30 bg-accent-a/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[2px] text-accent-a">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-a animate-blink" />
            Register
          </span>
          <h1 className="text-4xl font-bold tracking-tighter text-foreground">Daftar</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 animate-fade-down [animation-delay:0.4s]">
          <div>
            <label className="mb-2 block text-xs font-mono uppercase tracking-[2px] text-muted">Nama</label>
            <input
              type="text"
              required
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-foreground placeholder:text-muted focus:border-accent-a/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-mono uppercase tracking-[2px] text-muted">Email</label>
            <input
              type="email"
              required
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-foreground placeholder:text-muted focus:border-accent-a/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-mono uppercase tracking-[2px] text-muted">Password</label>
            <input
              type="password"
              required
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-foreground placeholder:text-muted focus:border-accent-a/50 focus:outline-none"
            />
          </div>
          {error && <p className="text-sm text-accent-b">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-white px-8 py-3.5 text-black transition-all hover:-translate-y-0.5 hover:bg-transparent hover:text-white disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Daftar'}
          </button>
        </form>
      </div>
    </div>
  )
}
