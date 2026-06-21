"use client"

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { Copy, Download, Home, Monitor, Smartphone, Star } from 'lucide-react'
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
    appName: 'Happ (US)',
    downloadUrl: 'https://apps.apple.com/us/app/happ-proxy-utility/id6504287215',
  },
  {
    id: 'ios-ru',
    title: 'iOS RU',
    appName: 'Happ (RU)',
    downloadUrl: 'https://apps.apple.com/ru/app/happ-proxy-utility-plus/id6746188973',
  },
  {
    id: 'android',
    title: 'Android',
    appName: 'Happ',
    downloadUrl: 'https://play.google.com/store/apps/details?id=com.happproxy',
  },
  {
    id: 'windows',
    title: 'Windows',
    appName: 'Happ',
    downloadUrl: 'https://github.com/Happ-proxy/happ-desktop/releases/latest/download/setup-Happ.x64.exe',
  },
  {
    id: 'mac',
    title: 'macOS',
    appName: 'Happ',
    downloadUrl: 'https://github.com/Happ-proxy/happ-desktop/releases/latest/download/Happ.macOS.universal.dmg',
  },
] as const

const plans = [
  { label: '1 месяц', price: '250 ₽', value: 'Pro 30 дней' },
  { label: '3 месяца', price: '720 ₽', value: 'Pro 90 дней' },
  { label: '6 месяцев', price: '1365 ₽', value: 'Pro 180 дней' },
]

export function DashboardClient({ subscription }: { email: string; subscription: Subscription }) {
  const router = useRouter()
  const [tab, setTab] = useState<'home' | 'premium'>('home')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [platformOpen, setPlatformOpen] = useState(false)
  const [selectedPlatform, setSelectedPlatform] = useState<(typeof platforms)[number] | null>(null)
  const [planOpen, setPlanOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<(typeof plans)[number] | null>(null)

  const active = subscription?.status === 'ACTIVE' && Boolean(subscription?.vpnKey)

  const daysLeft = useMemo(() => {
    if (!active || !subscription?.expiresAt) return null
    const diff = new Date(subscription.expiresAt).getTime() - Date.now()
    return Math.max(0, Math.ceil(diff / 86400000))
  }, [active, subscription])

  const expiryDate = subscription?.expiresAt
    ? new Date(subscription.expiresAt).toLocaleDateString('ru-RU')
    : null

  const handlePurchase = async (plan: (typeof plans)[number]) => {
    setLoading(true)
    setMessage('')

    const response = await fetch('/api/purchase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: plan.value }),
    })

    const data = await response.json()
    setLoading(false)

    if (!response.ok) {
      setMessage(data.error || 'Не удалось оформить подписку')
      return
    }

    setPlanOpen(false)
    setSelectedPlan(null)
    setMessage('Подписка оформлена')
    router.refresh()
  }

  const handleConnect = () => {
    setMessage('')
    if (!active) {
      setTab('premium')
      return
    }
    setPlatformOpen(true)
  }

  const copySubscription = async () => {
    if (!subscription?.vpnKey) return
    await navigator.clipboard.writeText(subscription.vpnKey)
    setMessage('Ссылка подписки скопирована')
  }

  const tabBtn = (isActive: boolean) =>
    'flex flex-1 flex-col items-center gap-1 py-4 text-xs font-medium transition ' +
    (isActive ? 'text-cyan-300' : 'text-slate-400 hover:text-white')

  const planCardBtn = (isSelected: boolean) =>
    'rounded-[18px] border p-4 text-left transition ' +
    (isSelected ? 'border-cyan-300/24 bg-cyan-300/10' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]')

  return (
    <main className="flex min-h-screen flex-col">
      <div className="flex flex-1 items-center justify-center px-4 pb-28 pt-20 sm:px-6">
        <div className="w-full max-w-md">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            {tab === 'home' && (
              <GlassCard className="p-8">
                <div className="flex flex-col items-center gap-8 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-xl font-semibold uppercase tracking-[0.18em] text-cyan-100">
                      sv
                    </div>
                    <div className="text-3xl font-semibold tracking-[-0.04em] text-white">sosavshii vpn</div>
                  </div>
                  <button
                    onClick={handleConnect}
                    className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-8 py-4 text-base font-semibold text-slate-950 transition hover:translate-y-[-1px]"
                  >
                    Подключиться
                  </button>
                  {message ? <p className="text-sm text-cyan-100">{message}</p> : null}
                </div>
              </GlassCard>
            )}

            {tab === 'premium' && (
              <GlassCard className="p-8">
                <div className="flex flex-col gap-6">
                  <div className="text-2xl font-semibold tracking-[-0.03em] text-white">Премиум</div>

                  {active ? (
                    <>
                      <div className="rounded-[18px] border border-emerald-400/20 bg-emerald-400/[0.06] p-5">
                        <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                          Активна
                        </span>
                        {daysLeft !== null ? (
                          <div className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white">{daysLeft} дн.</div>
                        ) : null}
                        <div className="mt-2 text-sm leading-7 text-slate-300">До окончания подписки</div>
                        <div className="text-sm text-slate-400">Дата окончания: {expiryDate}</div>
                      </div>
                      <button
                        onClick={() => {
                          setPlanOpen(true)
                          setMessage('')
                        }}
                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
                      >
                        Продлить подписку
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
                        <span className="inline-flex rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-300">
                          Неактивна
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setPlanOpen(true)
                          setMessage('')
                        }}
                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
                      >
                        Купить подписку
                      </button>
                    </>
                  )}

                  {message ? <p className="text-sm text-cyan-100">{message}</p> : null}
                </div>
              </GlassCard>
            )}
          </motion.div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[rgba(4,8,20,0.92)] backdrop-blur-md">
        <div className="mx-auto flex max-w-md">
          <button
            onClick={() => {
              setTab('home')
              setMessage('')
            }}
            className={tabBtn(tab === 'home')}
          >
            <Home size={20} />
            Главная
          </button>
          <button
            onClick={() => {
              setTab('premium')
              setMessage('')
            }}
            className={tabBtn(tab === 'premium')}
          >
            <Star size={20} />
            Премиум
          </button>
        </div>
      </div>

      {planOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(2,6,18,0.78)] px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">Выберите тариф</h2>
                <button
                  onClick={() => {
                    setPlanOpen(false)
                    setSelectedPlan(null)
                  }}
                  className="inline-flex min-h-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                >
                  Закрыть
                </button>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                {plans.map((plan) => (
                  <button
                    key={plan.value}
                    onClick={() => setSelectedPlan(plan)}
                    className={planCardBtn(selectedPlan?.value === plan.value)}
                  >
                    <div className="text-base font-semibold text-white">{plan.label}</div>
                    <div className="mt-1 text-sm text-slate-400">{plan.price}</div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => (selectedPlan ? handlePurchase(selectedPlan) : null)}
                disabled={!selectedPlan || loading}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px] disabled:opacity-40"
              >
                {loading ? 'Оформление...' : 'Оплатить'}
              </button>
            </GlassCard>
          </div>
        </div>
      ) : null}

      {platformOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(2,6,18,0.78)] px-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl">
            <GlassCard className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Выберите платформу</h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                    Выберите платформу, скачайте приложение и импортируйте ссылку подписки.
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

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {platforms.map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform)}
                    className={
                      selectedPlatform?.id === platform.id
                        ? 'rounded-[18px] border border-cyan-300/24 bg-cyan-300/10 p-5 text-left transition'
                        : 'rounded-[18px] border border-white/10 bg-white/[0.03] p-5 text-left transition hover:bg-white/[0.06]'
                    }
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-100">
                      {platform.id === 'mac' || platform.id === 'windows' ? <Monitor size={18} /> : <Smartphone size={18} />}
                    </div>
                    <div className="mt-4 text-lg font-semibold text-white">{platform.title}</div>
                    <div className="mt-2 text-sm text-slate-400">Рекомендуем {platform.appName}</div>
                  </button>
                ))}
              </div>

              {selectedPlatform ? (
                <div className="mt-8 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-slate-400">Рекомендуемое приложение</div>
                    <div className="mt-3 text-2xl font-semibold text-white">
                      {selectedPlatform.appName} для {selectedPlatform.title}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-400">Скачайте приложение и импортируйте ссылку подписки.</p>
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
                        <div className="mt-2 text-lg font-semibold text-white">Импортируйте в приложение</div>
                      </div>
                      <button
                        onClick={copySubscription}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/20"
                      >
                        <Copy size={16} /> Скопировать
                      </button>
                    </div>
                    <div className="mt-5 overflow-hidden rounded-[16px] border border-white/10 bg-black/20">
                      <pre className="overflow-x-auto p-4 text-xs leading-6 text-cyan-100 sm:text-sm">
                        {subscription?.vpnKey ?? 'Ссылка появится после покупки.'}
                      </pre>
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
