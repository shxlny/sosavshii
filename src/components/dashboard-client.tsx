"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { Copy, Download, LogOut, Monitor, Smartphone } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'

type Subscription = {
  id: string
  plan: string
  status: 'ACTIVE' | 'EXPIRED' | 'PENDING'
  vpnKey: string | null
  allVpnKeys: string | null
  inboundIds: string | null
  expiresAt: string | Date | null
} | null

const platforms = [
  {
    id: 'ios',
    title: 'iOS',
    appName: 'Happ',
    downloadUrl: 'https://apps.apple.com/',
  },
  {
    id: 'android',
    title: 'Android',
    appName: 'Happ',
    downloadUrl: 'https://play.google.com/store',
  },
  {
    id: 'mac',
    title: 'macOS',
    appName: 'Happ',
    downloadUrl: 'https://hiddify.com/',
  },
  {
    id: 'windows',
    title: 'Windows',
    appName: 'Happ',
    downloadUrl: 'https://hiddify.com/',
  },
] as const

export function DashboardClient({ email, subscription }: { email: string; subscription: Subscription }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [platformOpen, setPlatformOpen] = useState(false)
  const [selectedPlatform, setSelectedPlatform] = useState<(typeof platforms)[number] | null>(null)

  const active = subscription?.status === 'ACTIVE' && Boolean(subscription?.vpnKey)

  const statusText = useMemo(() => {
    if (active) return 'Подписка активна'
    if (subscription?.status === 'EXPIRED') return 'Подписка истекла'
    if (subscription?.status === 'PENDING') return 'Ожидает активации'
    return 'Подписка не подключена'
  }, [active, subscription?.status])

  const handlePurchase = async () => {
    setLoading(true)
    setMessage('')

    const response = await fetch('/api/purchase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: 'Pro 30 дней' }),
    })

    const data = await response.json()
    setLoading(false)

    if (!response.ok) {
      setMessage(data.error || 'Не удалось оформить подписку')
      return
    }

    setMessage('Подписка оформлена. Откройте подключение ещё раз.')
    router.refresh()
  }

  const handleConnect = () => {
    setMessage('')
    if (!active) {
      const premium = document.getElementById('premium')
      premium?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setMessage('Сначала нужно оформить подписку.')
      return
    }

    setPlatformOpen(true)
  }

  const copySubscription = async () => {
    if (!subscription?.vpnKey) return
    await navigator.clipboard.writeText(subscription.vpnKey)
    setMessage('Ссылка подписки скопирована')
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
    router.refresh()
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 pb-12 pt-28 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <GlassCard className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-10">
              <div className="flex justify-end">
                <button
                  onClick={logout}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                >
                  <LogOut size={16} /> Выйти
                </button>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-xl font-semibold uppercase tracking-[0.18em] text-cyan-100">
                  sv
                </div>
                <div className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">sosavshii vpn</div>
                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">
                  Личный кабинет для быстрого подключения. Оформите подписку и получите готовую ссылку для импорта в приложение.
                </p>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-400">Аккаунт</div>
                  <div className="mt-3 break-all text-lg font-semibold text-white">{email}</div>
                </div>
                <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-400">Статус</div>
                  <div className="mt-3 text-lg font-semibold text-white">{statusText}</div>
                </div>
                <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-400">Срок действия</div>
                  <div className="mt-3 text-lg font-semibold text-white">
                    {subscription?.expiresAt ? new Date(subscription.expiresAt).toLocaleDateString('ru-RU') : 'Не активирован'}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 text-center">
                <button
                  onClick={handleConnect}
                  className="inline-flex min-h-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-8 py-4 text-base font-semibold text-slate-950 transition hover:translate-y-[-1px]"
                >
                  Подключиться
                </button>
                <p className="max-w-xl text-sm leading-7 text-slate-400">
                  Если подписка активна, откроется выбор платформы и ссылка на рекомендуемое приложение. Если подписки нет, система переведёт Вас к покупке.
                </p>
                {message ? <p className="text-sm text-cyan-100">{message}</p> : null}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <section id="premium" className="mt-6">
          <GlassCard className="p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-medium tracking-[0.08em] text-cyan-200/82">Премиум доступ</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Оформите подписку и подключитесь без ручной настройки</h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-slate-400">
                  После покупки в кабинете сразу появится ссылка подписки. Её можно открыть в приложении и подключиться за пару нажатий.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: '1 месяц', price: '250 ₽' },
                  { label: '3 месяца', price: '720 ₽' },
                  { label: '6 месяцев', price: '1365 ₽' },
                ].map((plan) => (
                  <div key={plan.label} className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5 text-center">
                    <div className="text-sm text-slate-400">{plan.label}</div>
                    <div className="mt-3 text-2xl font-semibold text-white">{plan.price}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handlePurchase}
                disabled={loading}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px] disabled:opacity-60"
              >
                {loading ? 'Оформление подписки...' : 'Купить подписку'}
              </button>
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
              >
                Вернуться на главную
              </Link>
            </div>
          </GlassCard>
        </section>
      </div>

      {platformOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(2,6,18,0.78)] px-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl">
            <GlassCard className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Выберите платформу</h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                    Мы рекомендуем Happ как стартовое приложение. Выберите платформу, скачайте приложение из официального источника и импортируйте ссылку подписки.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setPlatformOpen(false)
                    setSelectedPlatform(null)
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                >
                  Закрыть
                </button>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {platforms.map((platform) => {
                  const activeCard = selectedPlatform?.id === platform.id
                  return (
                    <button
                      key={platform.id}
                      onClick={() => setSelectedPlatform(platform)}
                      className={activeCard
                        ? 'rounded-[18px] border border-cyan-300/24 bg-cyan-300/10 p-5 text-left transition'
                        : 'rounded-[18px] border border-white/10 bg-white/[0.03] p-5 text-left transition hover:bg-white/[0.06]'}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-100">
                        {platform.id === 'mac' || platform.id === 'windows' ? <Monitor size={18} /> : <Smartphone size={18} />}
                      </div>
                      <div className="mt-4 text-lg font-semibold text-white">{platform.title}</div>
                      <div className="mt-2 text-sm text-slate-400">Рекомендуем {platform.appName}</div>
                    </button>
                  )
                })}
              </div>

              {selectedPlatform ? (
                <div className="mt-8 grid gap-4 lg:grid-cols-[0.86fr_1.14fr]">
                  <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-slate-400">Рекомендуемое приложение</div>
                    <div className="mt-3 text-2xl font-semibold text-white">{selectedPlatform.appName} для {selectedPlatform.title}</div>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      Скачайте приложение из официального источника, затем импортируйте туда ссылку подписки из кабинета.
                    </p>
                    <a
                      href={selectedPlatform.downloadUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
                    >
                      <Download size={16} /> Скачать приложение
                    </a>
                  </div>

                  <div className="rounded-[18px] border border-white/10 bg-[rgba(5,10,22,0.88)] p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm text-slate-400">Ссылка подписки</div>
                        <div className="mt-2 text-lg font-semibold text-white">Импортируйте её в приложение</div>
                      </div>
                      <button
                        onClick={copySubscription}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/20"
                      >
                        <Copy size={16} /> Скопировать
                      </button>
                    </div>
                    <div className="mt-5 overflow-hidden rounded-[16px] border border-white/10 bg-black/20">
                      <pre className="overflow-x-auto p-4 text-xs leading-6 text-cyan-100 sm:text-sm">{subscription?.vpnKey ?? 'Ссылка подписки появится после покупки.'}</pre>
                    </div>
                  </div>
                </div>
              ) : null}
            </GlassCard>
          </div>
        </div>
      ) : null}
    </main>
  )
}
