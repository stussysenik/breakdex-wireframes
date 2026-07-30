'use client'

import { discover } from '@/lib/breakdex-data'
import { Header, TabBar } from './chrome'
import { Avatar } from './ui'
import { GitBranch, Music, Search, Users } from 'lucide-react'

export function Discover({
  onBack,
  onHome,
  openCombo,
  openStudio,
}: {
  onBack: () => void
  onHome: () => void
  openCombo: () => void
  openStudio: () => void
}) {
  return (
    <div className="flex h-full flex-col">
      <Header title="Discover" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
        <div className="mb-4 flex items-center gap-2 rounded-2xl bg-card px-4 py-3 text-muted-foreground">
          <Search className="size-5" />
          <span className="text-[15px]">Search threads, teachers, codes</span>
        </div>

        <h2 className="mb-3 text-[13px] font-bold tracking-widest text-muted-foreground">PUBLIC THREADS</h2>
        <div className="space-y-3">
          {discover.map((c, i) => (
            <button
              key={c.id}
              onClick={i === 0 ? openCombo : undefined}
              className="flex w-full items-center gap-3 rounded-2xl bg-card p-3.5 text-left"
            >
              <span onClick={openStudio} className="shrink-0">
                <Avatar initial={c.initial} className="size-11" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-bold">{c.title}</p>
                <p className="text-[13px] text-muted-foreground">by {c.author}</p>
                <div className="mt-1.5 flex items-center gap-3 text-[12px] font-semibold text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <GitBranch className="size-3.5" /> {c.moves} moves
                  </span>
                  <span className="flex items-center gap-1">
                    <Music className="size-3.5" /> {c.beats} beats
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="size-3.5" /> {c.learners}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <TabBar active="dex" onHome={onHome} />
    </div>
  )
}
