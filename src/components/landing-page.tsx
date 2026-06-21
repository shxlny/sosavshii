"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight, Globe2, LockKeyhole, ShieldCheck, Smartphone, WalletCards, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'

const advantages = [
  {
    title: 'Полная конфиденциальность',
    text: 'Трафик проходит через защищённый туннель, а подключение остаётся приватным и стабильным каждый день.',
    icon: LockKeyhole,
  },
  {
    title: 'Большой выбор доступных платформ',
    text: 'Один доступ подходит для телефона, ноутбука и рабочего устройства без сложной ручной настройки.',
    icon: Smartphone,
  },
  {
    title: 'Удобство в использовании',
    text: 'После оплаты ссылка на подписку сразу появляется в личном кабинете и готова к подключению.',
    icon: ShieldCheck,
  },
  {
    title: 'Большой выбор регионов',
    text: 'Несколько направлений и готовые серверы для повседневного использования, стриминга и обхода ограничений.',
    icon: Globe2,
  },
  {
    title: 'Низкие цены',
    text: 'Понятные тарифы без сложных условий, чтобы подключение было доступным и удобным для продления.',
    icon: WalletCards,
  },
]

const plans = [
  {
    title: '1 месяц',
    price: '250',
    suffix: '/мес.',
    note: 'Быстрый старт для ежедневного использования.',
  },
  {
    title: '3 месяца',
    price: '720',
    suffix: '/мес.',
    note: 'Надёжный вариант на сезон с комфортной ценой.',
    featured: true,
    badge: 'Экономия 4%',
  },
  {
    title: '6 месяцев',
    price: '1365',
    suffix: '/мес.',
    note: 'Долгий доступ без лишних продлений и пауз.',
  },
]

const faqs = [
  {
    question: 'Как работает?',
    answer:
      'VPN скрывает Ваш IP адрес и перенаправляет интернет-трафик через зашифрованный VPN-туннель. Это помогает защитить цифровую активность и сохранить доступ к нужным сервисам.',
  },
  {
    question: 'Как начать пользоваться?',
    answer:
      'Для подключения к одному из наших серверов Вам нужно открыть личный кабинет через кнопку «Начать», выбрать тариф, оформить подписку, скачать рекомендованное приложение для своей платформы и вставить ссылку подписки.',
  },
  {
    question: 'У меня возникли проблемы при использовании сервиса, что делать?',
    answer:
      'Если что-то работает нестабильно, рекомендуем обратиться в поддержку. Актуальные контакты должны быть доступны на странице контактов или в канале поддержки сервиса.',
  },
  {
    question: 'Насколько безопасен сервис?',
    answer:
      'Сервис спроектирован так, чтобы соединение оставалось защищённым, а Ваши данные не раскрывались третьим лицам во время обычного использования.',
  },
  {
    question: 'Нужно ли мне постоянно использовать VPN?',
    answer:
      'Если Вы хотите, чтобы реальное местоположение оставалось скрытым, а трафик был зашифрован, VPN лучше держать включённым постоянно, особенно в публичных и недоверенных сетях.',
  },
]

export function LandingPage() {
  return (
    <main className="pb-20 pt-28 sm:pt-32">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
            <div className="space-y-5">
              <p className="text-sm font-medium tracking-[0.08em] text-cyan-200/82">Быстрый доступ, стабильное соединение, понятное подключение.</p>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl lg:text-[5.5rem]">
                Очень быстрый VPN для тех, кому важны безопасность, надёжность и комфорт каждый день.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                sosavshii vpn помогает быстро получить приватное подключение без лишней рутины: вход, выбор тарифа, ссылка подписки и готовое подключение в одном аккуратном потоке.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/sign-up"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
              >
                Начать
              </Link>
              <a
                href="#pricing"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
              >
                Смотреть тарифы
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
            <GlassCard className="p-3 sm:p-4">
              <div className="grid gap-3 rounded-[24px] border border-white/10 bg-[rgba(6,11,24,0.88)] p-5 sm:grid-cols-[1.1fr_0.9fr] sm:p-6">
                <div className="rounded-[20px] border border-white/10 bg-[rgba(255,255,255,0.03)] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-300">Статус сервиса</span>
                    <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      Online
                    </span>
                  </div>
                  <div className="mt-8 text-4xl font-semibold tracking-[-0.04em] text-white">Быстро, безопасно, надёжно.</div>
                  <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                    Доступ оформляется в личном кабинете за пару шагов. После покупки пользователь получает готовую ссылку подписки и может подключиться в рекомендованном приложении.
                  </p>
                </div>

                <div className="grid gap-3">
                  {[
                    ['Моментальная выдача', 'Ссылка подписки появляется сразу после оформления.'],
                    ['Подключение без хаоса', 'Один кабинет, одна кнопка, один понятный сценарий.'],
                    ['Современный стек', 'VLESS Reality и готовая схема подключения.'],
                  ].map(([title, text]) => (
                    <div key={title} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4">
                      <div className="text-base font-semibold text-white">{title}</div>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <section id="benefits" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-sm font-medium tracking-[0.08em] text-cyan-200/82">Почему именно мы?</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Наши основные преимущества</h2>
            <p className="max-w-xl text-base leading-8 text-slate-400">
              Сервис собран вокруг простого сценария: быстро оформить доступ, легко подключиться, спокойно пользоваться каждый день с телефона или ноутбука.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {advantages.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className={index === 0 ? 'sm:col-span-2 xl:col-span-2' : ''}
                >
                  <GlassCard className="h-full p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-200">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium tracking-[0.08em] text-cyan-200/82">Справедливые цены</p>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Выберите подходящий Вам тариф</h2>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <GlassCard className={plan.featured ? 'h-full border-cyan-300/24 bg-[linear-gradient(180deg,rgba(120,233,255,0.08),rgba(255,255,255,0.04))] p-6 sm:p-7' : 'h-full p-6 sm:p-7'}>
                <div className="flex min-h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-2xl font-semibold text-white">{plan.title}</div>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{plan.note}</p>
                    </div>
                    {plan.badge ? (
                      <span className="rounded-full border border-cyan-300/18 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-10 flex items-end gap-2">
                    <span className="text-6xl font-semibold tracking-[-0.05em] text-white">{plan.price}</span>
                    <span className="pb-3 text-base text-slate-400">{plan.suffix}</span>
                  </div>

                  <Link
                    href="/auth/sign-up"
                    className={plan.featured
                      ? 'mt-10 inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]'
                      : 'mt-10 inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]'}
                  >
                    Выбрать тариф
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-sm font-medium tracking-[0.08em] text-cyan-200/82">Ответы на частые вопросы</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Найдите ответы на самые распространённые вопросы</h2>
            <p className="max-w-xl text-base leading-8 text-slate-400">
              Здесь собраны ключевые моменты о подключении, безопасности и первом запуске. Всё, что нужно понять до покупки и после неё.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((item, index) => (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <GlassCard className="p-6 sm:p-7">
                  <h3 className="text-xl font-semibold text-white">{item.question}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{item.answer}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto mt-24 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <GlassCard className="p-6 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-2xl font-semibold tracking-[-0.03em] text-white">sosavshii vpn</div>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                Технологичный VPN-сервис с понятной покупкой, быстрой выдачей подписки и удобным подключением на популярных платформах.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/sign-in"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
              >
                Войти
              </Link>
              <Link
                href="/auth/sign-up"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
              >
                Начать <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </GlassCard>
      </footer>
    </main>
  )
}
