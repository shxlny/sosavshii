import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import { getSession } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'sosavshii vpn',
  description: 'sosavshii vpn - приватный VPN с мгновенной выдачей подписки',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()

  return (
    <html lang="ru">
      <body>
        <div className="relative min-h-screen overflow-x-hidden">
          <header className="fixed inset-x-0 top-0 z-50">
            <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between rounded-full border border-white/10 bg-[rgba(5,10,22,0.84)] px-4 py-3 shadow-[0_18px_50px_-22px_rgba(82,170,255,0.42)] backdrop-blur-2xl sm:px-6">
                <Link href="/" className="flex items-center gap-3 text-white">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100">
                    sv
                  </span>
                  <div>
                    <div className="text-sm font-semibold tracking-[-0.02em] text-white">sosavshii vpn</div>
                    <div className="text-xs text-slate-400">Быстро. Безопасно. Надёжно.</div>
                  </div>
                </Link>

                <div className="flex items-center gap-2 sm:gap-3">
                  {session ? (
                    <Link
                      href="/dashboard"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/20"
                    >
                      Личный кабинет
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/auth/sign-in"
                        className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                      >
                        Войти
                      </Link>
                      <Link
                        href="/auth/sign-up"
                        className="inline-flex min-h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8af0ff,#6cb8ff)] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
                      >
                        Начать
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
