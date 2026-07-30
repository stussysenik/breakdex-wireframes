'use client'

import type { ReactNode } from 'react'
import { ChevronLeft, LayoutGrid, Plus, PartyPopper, Settings } from 'lucide-react'

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 text-foreground">
      <span className="text-[15px] font-semibold tabular-nums">4:56</span>
      <div className="h-7 w-28 rounded-full bg-foreground" aria-hidden />
      <div className="flex items-center gap-1.5">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor" aria-hidden>
          <path d="M8.5 2.2c2.3 0 4.4.9 6 2.4l1-1A10 10 0 0 0 1.5 3.6l1 1a8.5 8.5 0 0 1 6-2.4Zm0 3.2c1.4 0 2.7.6 3.7 1.5l1-1a7 7 0 0 0-9.4 0l1 1a5.3 5.3 0 0 1 3.7-1.5Zm0 3.1c.7 0 1.3.3 1.8.7l-1.8 1.9-1.8-1.9c.5-.4 1.1-.7 1.8-.7Z" />
        </svg>
        <div className="flex h-3 w-6 items-center rounded-[3px] border border-foreground/40 px-[1.5px]">
          <div className="h-1.5 w-1.5 rounded-[1px] bg-destructive" />
        </div>
      </div>
    </div>
  )
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-neutral-200 p-0 sm:p-6">
      <div className="relative flex h-dvh w-full max-w-[420px] flex-col overflow-hidden bg-background sm:h-[880px] sm:rounded-[44px] sm:border-8 sm:border-neutral-900 sm:shadow-2xl">
        {children}
      </div>
    </div>
  )
}

export function Header({
  title,
  onBack,
  right,
}: {
  title?: string
  onBack?: () => void
  right?: ReactNode
}) {
  return (
    <div className="relative flex h-12 items-center px-4">
      {onBack ? (
        <button onClick={onBack} className="z-10 -ml-1 flex items-center gap-0.5 text-foreground/80 active:opacity-60">
          <ChevronLeft className="size-6" strokeWidth={2.5} />
          <span className="text-[17px] font-medium">Back</span>
        </button>
      ) : (
        <span className="w-16" />
      )}
      {title && (
        <span className="pointer-events-none absolute inset-x-0 text-center text-[19px] font-bold tracking-tight">
          {title}
        </span>
      )}
      <div className="z-10 ml-auto">{right}</div>
    </div>
  )
}

const TABS = [
  { key: 'dex', label: 'Breakdex', Icon: LayoutGrid },
  { key: 'add', label: 'Add', Icon: Plus },
  { key: 'review', label: 'Review', Icon: PartyPopper },
  { key: 'settings', label: 'Settings', Icon: Settings },
] as const

export function TabBar({ active = 'dex', onHome }: { active?: string; onHome?: () => void }) {
  return (
    <div className="mt-auto border-t border-border/60 bg-background/80 backdrop-blur">
      <div className="flex items-stretch justify-around px-2 pt-2 pb-6">
        {TABS.map(({ key, label, Icon }) => {
          const on = key === active
          return (
            <button
              key={key}
              onClick={key === 'dex' ? onHome : undefined}
              className={`flex min-w-[60px] flex-col items-center gap-1 py-1 ${on ? 'text-primary' : 'text-muted-foreground'}`}
            >
              <Icon className="size-6" strokeWidth={on ? 2.4 : 2} />
              <span className="text-[11px] font-semibold">{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
