'use client'

import { useEffect, useState } from 'react'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'0' | '1' | '2' | '3' | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('theme') as '0' | '1' | '2' | '3' | null
    if (stored) setTheme(stored)
    else setTheme('0')
  }, [])

  useEffect(() => {
    if (theme === null) return
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const current = theme ?? '0'
    const next = (String((Number(current) + 1) % 4)) as '0' | '1' | '2' | '3'
    setTheme(next)
  }

  return (
    <div>
      {children}
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={toggleTheme}
        className="fixed right-6 top-6 z-50 rounded-full border border-white/20 bg-white/5 p-3 text-xs font-mono uppercase tracking-[2px] text-white/70 backdrop-blur transition-colors hover:border-white/50 hover:text-white"
      >
        Mode {theme ?? '0'}
      </button>
    </div>
  )
}
