'use client'

import { useState } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Background } from '@/components/background'
import { Link } from 'next/link'

export default function LoginPage() {
  const { status } = useSession()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (status === 'authenticated') router.push('/dashboard')
  }, [status, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (res?.error) {
      setError('Email atau password salah.')
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-10 py-20">
      <Background />
      <div className="w-full max-w-[420px]">
        <div className="mb-10 text-center animate-reveal-up">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-a/30 bg-accent-a/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[2px] text-accent-a">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-a animate-blink" />
            Login
          </span>
          <h1 className="text-4xl font-bold tracking-tighter text-foreground">Masuk</h1>
          <p className="mt-3 text-sm font-light text-muted">Kelola catatan keuanganmu</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 animate-fade-down [animation-delay:0.4s]">
          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-mono uppercase tracking-[2px] text-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-foreground placeholder:text-muted focus:border-accent-a/50 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-xs font-mono uppercase tracking-[2px] text-muted">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-foreground placeholder:text-muted focus:border-accent-a/50 focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-sm text-accent-b">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-white px-8 py-3.5 text-black transition-all hover:-translate-y-0.5 hover:bg-transparent hover:text-white disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-light text-muted">
          Belum punya akun?{' '}
          <Link href="/register" className="text-accent-a underline-offset-4 hover:underline">
            Daftar
          </Link>
        </p>
      </div>
    </div>
  )
}
