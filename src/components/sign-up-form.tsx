"use client"

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function SignUpForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    const data = await response.json()
    setLoading(false)

    if (!response.ok) {
      setError(data.error || 'Ошибка регистрации')
      return
    }

    router.push('/auth/sign-in')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/30" placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/30" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/30" placeholder="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      <button className="w-full rounded-full bg-[linear-gradient(135deg,#74e7ff,#9b7cff)] px-4 py-3 font-semibold text-slate-950 shadow-[0_15px_40px_-14px_rgba(116,231,255,0.7)]" disabled={loading}>{loading ? 'Создание...' : 'Создать аккаунт'}</button>
    </form>
  )
}
