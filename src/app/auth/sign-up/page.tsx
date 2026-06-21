import Link from 'next/link'
import { SignUpForm } from '@/components/sign-up-form'
import { GlassCard } from '@/components/ui/glass-card'

export default function SignUpPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-92px)] max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <GlassCard className="p-8 sm:p-10">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-white">Создайте доступ за пару шагов.</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-slate-400">После регистрации вы сможете сразу оформить подписку и получить VPN ключ в личном кабинете.</p>
          <div className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.03] p-5 text-sm leading-6 text-slate-300">
            sosavshii vpn делает поток простым: аккаунт, оплата, ключ, подключение.
          </div>
        </GlassCard>
        <GlassCard className="p-8 sm:p-10">
          <div className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-[12px] text-cyan-100">регистрация</div>
          <h2 className="mt-5 text-2xl font-semibold text-white">Новый аккаунт</h2>
          <p className="mt-2 text-sm text-slate-400">Создайте профиль для покупки и управления подпиской.</p>
          <div className="mt-6"><SignUpForm /></div>
          <p className="mt-5 text-sm text-slate-400">Уже есть аккаунт? <Link href="/auth/sign-in" className="text-cyan-300">Войти</Link></p>
        </GlassCard>
      </div>
    </main>
  )
}
