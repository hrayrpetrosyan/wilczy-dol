'use client'

import { useState, useEffect } from 'react'

const STORAGE_KEY = 'demo_unlocked'
const PASSWORD = 'demo24'

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState<boolean | null>(null)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      setUnlocked(sessionStorage.getItem(STORAGE_KEY) === '1')
    } catch {
      setUnlocked(false)
    }
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (password === PASSWORD) {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // ignore
      }
      setUnlocked(true)
    } else {
      setError('Nieprawidłowe hasło')
      setPassword('')
    }
  }

  if (unlocked) {
    return <>{children}</>
  }

  if (unlocked === null) {
    return (
      <div className="min-h-screen bg-background-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background-dark px-4">
      <div className="absolute inset-0 hero-gradient opacity-90" />
      <div className="absolute inset-0 ember-overlay" />
      <div className="relative z-10 w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 text-primary mb-8">
          <span className="material-symbols-outlined text-4xl">shield_moon</span>
          <span className="text-xl font-bold italic text-slate-100">Tawerna Wilczy Dół</span>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-charcoal/80 backdrop-blur border border-white/10 rounded-xl p-8 shadow-2xl"
        >
          <label htmlFor="demo-password" className="block text-primary text-sm font-bold uppercase tracking-widest mb-2">
            Hasło dostępu
          </label>
          <input
            id="demo-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Wprowadź hasło"
            className="w-full bg-background-dark/80 border border-white/10 rounded-lg px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            autoFocus
            autoComplete="current-password"
          />
          {error && (
            <p className="mt-2 text-sm text-red-400" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-6 w-full py-3 rounded-lg bg-primary hover:bg-primary/90 text-background-dark font-bold uppercase tracking-wider transition-colors shadow-[0_0_15px_rgba(236,156,19,0.3)]"
          >
            Wejdź
          </button>
        </form>
        <p className="mt-6 text-center text-slate-500 text-xs">
          Wersja demonstracyjna
        </p>
      </div>
    </div>
  )
}
