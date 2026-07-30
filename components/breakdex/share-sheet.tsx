'use client'

import { useState } from 'react'
import { combo, roster } from '@/lib/breakdex-data'
import { Avatar, RoleToggle } from './ui'
import { Check, ChevronRight, Copy, Globe, GitBranch, Link2, Lock, QrCode, Users } from 'lucide-react'

type Vis = 'private' | 'invite' | 'public'

const VIS: { key: Vis; Icon: typeof Lock; title: string; sub: string }[] = [
  { key: 'private', Icon: Lock, title: 'Private', sub: 'Only you can see this thread' },
  { key: 'invite', Icon: Link2, title: 'Invite only', sub: 'Anyone with the link or code' },
  { key: 'public', Icon: Globe, title: 'Public studio', sub: 'Listed on your profile & Discover' },
]

export function ShareSheet({
  open,
  onClose,
  mode,
  setMode,
  vis,
  setVis,
  goRoster,
  goPublic,
  goTree,
}: {
  open: boolean
  onClose: () => void
  mode: 'teach' | 'learn'
  setMode: (m: 'teach' | 'learn') => void
  vis: Vis
  setVis: (v: Vis) => void
  goRoster: () => void
  goPublic: () => void
  goTree: () => void
}) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div
      className={`absolute inset-0 z-40 transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-foreground/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 max-h-[92%] overflow-y-auto rounded-t-[28px] bg-background pb-8 no-scrollbar transition-transform duration-300 ${open ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="sticky top-0 z-10 bg-background px-5 pt-3">
          <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-border" />
          <div className="flex items-baseline justify-between">
            <h2 className="text-[22px] font-bold tracking-tight">Share thread</h2>
            <button onClick={onClose} className="text-[15px] font-semibold text-primary">Done</button>
          </div>
          <p className="mb-4 text-[14px] text-muted-foreground">
            {combo.title} · {combo.moves.length} moves · {combo.beats} beats
          </p>
          <div className="pb-4">
            <RoleToggle mode={mode} onChange={setMode} />
          </div>
        </div>

        {mode === 'teach' ? (
          <div className="space-y-5 px-5">
            <div className="space-y-2">
              {VIS.map(({ key, Icon, title, sub }) => {
                const on = vis === key
                return (
                  <button
                    key={key}
                    onClick={() => setVis(key)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left ${on ? 'border-primary bg-accent' : 'border-border bg-card'}`}
                  >
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${on ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                      <Icon className="size-5" strokeWidth={2.3} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-bold">{title}</span>
                      <span className="block text-[13px] text-muted-foreground">{sub}</span>
                    </span>
                    <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? 'border-primary bg-primary' : 'border-border'}`}>
                      {on && <Check className="size-3 text-primary-foreground" strokeWidth={3.5} />}
                    </span>
                  </button>
                )
              })}
            </div>

            {vis !== 'private' && (
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted px-3 py-2.5">
                    <Link2 className="size-4 shrink-0 text-muted-foreground" />
                    <span className="truncate font-mono text-[13px] text-foreground/80">breakdex.app/t/kelo/test-battle</span>
                  </div>
                  <button
                    onClick={copy}
                    className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground active:opacity-80"
                  >
                    {copied ? <Check className="size-5" strokeWidth={3} /> : <Copy className="size-5" strokeWidth={2.3} />}
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="grid size-16 place-items-center rounded-xl border border-border bg-muted text-muted-foreground">
                    <QrCode className="size-9" strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-muted-foreground">Class code</p>
                    <p className="font-mono text-[26px] font-bold tracking-[0.2em]">7F3-QX</p>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={goRoster}
              className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3.5"
            >
              <Users className="size-5 text-primary" />
              <span className="flex-1 text-left text-[15px] font-bold">Roster</span>
              <span className="flex -space-x-2">
                {roster.slice(0, 3).map((s) => (
                  <Avatar key={s.id} initial={s.initial} className="size-7 ring-2 ring-card" />
                ))}
              </span>
              <span className="text-[14px] font-semibold text-muted-foreground">{roster.length}</span>
              <ChevronRight className="size-5 text-muted-foreground" />
            </button>

            <button
              onClick={goPublic}
              className="w-full rounded-2xl bg-primary py-4 text-[16px] font-bold text-primary-foreground active:opacity-90"
            >
              {vis === 'public' ? 'Publish to studio' : vis === 'invite' ? 'Send invite' : 'Save privately'}
            </button>
          </div>
        ) : (
          <div className="space-y-5 px-5">
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-[13px] font-bold tracking-widest text-muted-foreground">LEARNING FROM</p>
              <div className="mt-3 flex items-center gap-3">
                <Avatar initial="K" className="size-11" />
                <div className="flex-1">
                  <p className="text-[16px] font-bold">Kelo</p>
                  <p className="text-[13px] text-muted-foreground">{combo.handle} · original author</p>
                </div>
              </div>
            </div>

            <button
              onClick={goTree}
              className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3.5"
            >
              <GitBranch className="size-5 text-primary" />
              <span className="flex-1 text-left">
                <span className="block text-[15px] font-bold">History tree</span>
                <span className="block text-[13px] text-muted-foreground">See every fork of this thread</span>
              </span>
              <ChevronRight className="size-5 text-muted-foreground" />
            </button>

            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-[14px] leading-relaxed text-pretty text-muted-foreground">
                Adding this to your Dex creates <span className="font-semibold text-foreground">your own fork</span> — a
                new node on the tree. Edit the thread freely; the lineage back to Kelo stays intact.
              </p>
            </div>

            <button
              onClick={goPublic}
              className="w-full rounded-2xl bg-primary py-4 text-[16px] font-bold text-primary-foreground active:opacity-90"
            >
              Add to my Dex & open lesson
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
