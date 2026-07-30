'use client'

import { combo, historyTree } from '@/lib/breakdex-data'
import { Header, TabBar } from './chrome'
import { Chip } from './ui'
import { GitBranch } from 'lucide-react'

export function HistoryTree({ onBack, onHome }: { onBack: () => void; onHome: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <Header title="History" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
        <div className="mb-1 flex items-center gap-2">
          <GitBranch className="size-6 text-primary" />
          <h1 className="text-[26px] font-bold tracking-tight">Infinite tree</h1>
        </div>
        <p className="mb-6 text-[14px] text-muted-foreground text-pretty">
          Every share and fork of <span className="font-semibold text-foreground">{combo.title}</span> is one node. The
          thread never breaks — it only branches.
        </p>

        <ol className="relative">
          {historyTree.map((n, i) => {
            const teacher = n.role === 'teacher'
            const you = n.user === 'You'
            return (
              <li key={n.id} className="relative flex pb-1" style={{ paddingLeft: n.depth * 26 }}>
                {/* connector rail */}
                <div className="relative flex w-6 flex-col items-center">
                  {i !== 0 && <span className="absolute -top-1 h-6 w-0.5 bg-border" />}
                  <span
                    className={`z-10 mt-1 size-4 shrink-0 rounded-full ring-4 ring-background ${you ? 'bg-primary' : teacher ? 'bg-foreground' : 'border-2 border-foreground bg-background'}`}
                  />
                  {i !== historyTree.length - 1 && <span className="mt-0.5 w-0.5 flex-1 bg-border" />}
                </div>

                <div
                  className={`mb-3 ml-1 flex-1 rounded-2xl border p-3.5 ${you ? 'border-primary bg-accent' : 'border-border bg-card'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-bold">{n.user}</span>
                    <Chip tone={teacher ? 'primary' : 'ghost'}>{teacher ? 'Teaching' : 'Learning'}</Chip>
                  </div>
                  <p className="mt-1 text-[13px] font-medium text-muted-foreground">
                    {n.action} · {n.when}
                  </p>
                  <div className="mt-2 flex items-center justify-between rounded-xl bg-muted px-3 py-2">
                    <span className="truncate text-[13px] font-semibold">{n.variant}</span>
                    <span className="shrink-0 text-[12px] font-bold tabular-nums text-muted-foreground">{n.beats} beats</span>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
      <TabBar active="dex" onHome={onHome} />
    </div>
  )
}
