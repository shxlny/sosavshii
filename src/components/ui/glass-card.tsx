"use client"

import { cn } from '@/lib/utils'

export function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] shadow-[0_20px_60px_-34px_rgba(80,148,255,0.45)] backdrop-blur-2xl',
        className,
      )}
    >
      {children}
    </div>
  )
}
