'use client'

import type { ReactNode } from 'react'
import type { Move, Role } from '@/lib/breakdex-data'
import { GraduationCap, Share2 } from 'lucide-react'

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[13px] font-bold tracking-widest text-muted-foreground">{children}</p>
}

/** teacher / student — a color-coded state indicator, never an action. */
export function RoleBadge({ role }: { role: Role }) {
  const teach = role === 'teacher'
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${teach ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}
    >
      {teach ? <Share2 className="size-3" strokeWidth={2.5} /> : <GraduationCap className="size-3" strokeWidth={2.5} />}
      {teach ? 'teaching' : 'learning'}
    </span>
  )
}

export function Chip({
  children,
  tone = 'muted',
}: {
  children: ReactNode
  tone?: 'muted' | 'primary' | 'ghost'
}) {
  const tones = {
    muted: 'bg-muted text-muted-foreground',
    primary: 'bg-primary text-primary-foreground',
    ghost: 'border border-border text-foreground/70',
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[13px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  )
}

/** A combo rendered as a thread of connected move-dots. */
export function MoveThread({ moves, activeId }: { moves: Move[]; activeId?: string }) {
  return (
    <ol className="relative pl-1">
      {moves.map((m, i) => {
        const active = m.id === activeId
        return (
          <li key={m.id} className="relative flex gap-3 pb-1">
            <div className="relative flex w-5 flex-col items-center">
              {i !== 0 && <span className="absolute top-0 h-1/2 w-0.5 -translate-y-full bg-border" />}
              <span
                className="mt-1.5 size-3 shrink-0 rounded-full ring-4 ring-background"
                style={{ backgroundColor: m.color }}
              />
              {i !== moves.length - 1 && <span className="mt-0.5 w-0.5 flex-1 bg-border" />}
            </div>
            <div className={`mb-1 flex-1 rounded-2xl px-4 py-3 ${active ? 'bg-accent' : 'bg-card'} border border-border/70`}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[15px] font-semibold leading-tight text-pretty">{m.name}</p>
                <span className="shrink-0 text-[13px] font-bold tabular-nums text-muted-foreground">{m.beats}</span>
              </div>
              <p className="mt-0.5 text-[12px] font-medium text-muted-foreground">{m.category}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** 15-beat grid, one segment per move, sized to beat count. */
export function BeatGrid({ moves, total }: { moves: Move[]; total: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[13px] font-bold tracking-widest text-muted-foreground">BEAT GRID</span>
        <span className="text-[13px] font-bold text-muted-foreground">{total} BEATS</span>
      </div>
      <div className="flex gap-1.5">
        {moves.map((m) => (
          <div
            key={m.id}
            className="flex h-10 items-center justify-center rounded-lg text-[13px] font-bold text-primary-foreground"
            style={{ flexGrow: m.beats, backgroundColor: m.color }}
          >
            {m.beats}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Teaching ⇄ Learning — the toggle that decides which view state you see. */
export function RoleToggle({
  mode,
  onChange,
}: {
  mode: 'teach' | 'learn'
  onChange: (m: 'teach' | 'learn') => void
}) {
  return (
    <div className="flex rounded-full bg-muted p-1">
      <button
        onClick={() => onChange('teach')}
        className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-[14px] font-bold transition-colors ${mode === 'teach' ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground'}`}
      >
        <Share2 className="size-4" strokeWidth={2.5} /> Teaching
      </button>
      <button
        onClick={() => onChange('learn')}
        className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-[14px] font-bold transition-colors ${mode === 'learn' ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground'}`}
      >
        <GraduationCap className="size-4" strokeWidth={2.5} /> Learning
      </button>
    </div>
  )
}

export function Avatar({ initial, className = '' }: { initial: string; className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-primary/10 text-[14px] font-bold text-primary ${className}`}
    >
      {initial}
    </span>
  )
}

export function VideoStub({ label = '0:03' }: { label?: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-900">
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 place-items-center rounded-full bg-background/90">
          <span className="ml-1 border-y-[9px] border-l-[15px] border-y-transparent border-l-foreground" />
        </span>
      </div>
      <span className="absolute bottom-2 right-3 rounded bg-background/20 px-1.5 py-0.5 text-[12px] font-semibold text-primary-foreground tabular-nums">
        {label}
      </span>
    </div>
  )
}
