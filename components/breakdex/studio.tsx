'use client'

import { combo, discover } from '@/lib/breakdex-data'
import { Header, TabBar } from './chrome'
import { Avatar, Chip } from './ui'
import { ChevronRight, Globe, Users } from 'lucide-react'

const stats = [
  { n: '2', label: 'Threads' },
  { n: '42', label: 'Learners' },
  { n: '5', label: 'Forks' },
]

export function Studio({
  onBack,
  onHome,
  openCombo,
  openRoster,
}: {
  onBack: () => void
  onHome: () => void
  openCombo: () => void
  openRoster: () => void
}) {
  const threads = [discover[0], discover[2]]
  return (
    <div className="flex h-full flex-col">
      <Header title="Studio" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
        <div className="flex flex-col items-center pt-2 text-center">
          <Avatar initial="K" className="size-20 text-[30px]" />
          <h1 className="mt-3 text-[24px] font-bold tracking-tight">{combo.author}</h1>
          <p className="text-[14px] text-muted-foreground">{combo.handle}</p>
          <div className="mt-1 flex items-center gap-1 text-[13px] font-semibold text-primary">
            <Globe className="size-4" /> Public studio
          </div>
        </div>

        <div className="mt-5 flex rounded-2xl bg-card py-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-1 flex-col items-center">
              <span className="text-[22px] font-bold text-primary">{s.n}</span>
              <span className="text-[13px] text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>

        <button
          onClick={openRoster}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-card p-3.5"
        >
          <Users className="size-5 text-primary" />
          <span className="flex-1 text-left text-[15px] font-bold">Manage roster</span>
          <ChevronRight className="size-5 text-muted-foreground" />
        </button>

        <h2 className="mb-3 mt-6 text-[13px] font-bold tracking-widest text-muted-foreground">PUBLISHED THREADS</h2>
        <div className="space-y-3">
          {threads.map((t, i) => (
            <button
              key={t.id}
              onClick={i === 0 ? openCombo : undefined}
              className="flex w-full items-center gap-3 rounded-2xl bg-card p-3.5 text-left"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-bold">{t.title}</p>
                <p className="text-[13px] text-muted-foreground">
                  {t.moves} moves · {t.beats} beats · {t.learners} learners
                </p>
              </div>
              <Chip tone="primary">
                <Globe className="size-3.5" /> Public
              </Chip>
            </button>
          ))}
        </div>
      </div>
      <TabBar active="dex" onHome={onHome} />
    </div>
  )
}
