import Link from 'next/link'
import { SignInForm } from '@/components/sign-in-form'
import { GlassCard } from '@/components/ui/glass-card'

export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-92px)] max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <GlassCard className="p-8 sm:p-10">
          <div className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-[12px] text-cyan-100">вход в sosavshii vpn</div>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white">Возвращайтесь в кабинет.</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-slate-400">Здесь появится ключ, статус подписки и все действия по продлению доступа.</p>
        </GlassCard>
        <GlassCard className="p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-white">Войти</h2>
          <p className="mt-2 text-sm text-slate-400">Введите email и пароль, чтобы открыть личный кабинет.</p>
          <div className="mt-6"><SignInForm /></div>
          <p className="mt-5 text-sm text-slate-400">Нет аккаунта? <Link href="/auth/sign-up" className="text-cyan-300">Создать</Link></p>
        </GlassCard>
      </div>
    </main>
  )
}
