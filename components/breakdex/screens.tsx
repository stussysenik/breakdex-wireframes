'use client'

import { useState } from 'react'
import {
  ChevronRight,
  Copy,
  Check,
  Globe,
  GitFork,
  Play,
  Search,
  Send,
  Share2,
  UserPlus,
  Users,
  Waypoints,
} from 'lucide-react'
import {
  combo,
  historyTree,
  roster,
  discover,
  teacher,
  visibilityMeta,
  invite,
  type Visibility,
} from '@/lib/breakdex-data'
import { Header } from './chrome'
import { Avatar, BeatGrid, Chip, MoveThread, RoleBadge, RoleToggle, SectionLabel, VideoStub } from './ui'

type Mode = 'teach' | 'learn'
type Nav = { back: () => void; go: (s: 'tree' | 'studio' | 'roster' | 'discover' | 'combo') => void }

const Scroll = ({ children }: { children: React.ReactNode }) => (
  <div className="flex-1 space-y-6 overflow-y-auto px-5 pb-8 pt-2 no-scrollbar">{children}</div>
)

/* ── Combo hub ─────────────────────────────────────────────── */
export function ComboScreen({
  mode,
  setMode,
  visibility,
  onShare,
  nav,
}: {
  mode: Mode
  setMode: (m: Mode) => void
  visibility: Visibility
  onShare: () => void
  nav: Nav
}) {
  const thread = combo.moves.map((m) => m.name).join('  →  ')
  return (
    <>
      <Header title={combo.title} onBack={nav.back} right={<Chip tone="ghost">IDEA</Chip>} />
      <Scroll>
        <RoleToggle mode={mode} onChange={setMode} />
        <p className="text-[14px] leading-relaxed text-pretty text-muted-foreground">{thread}</p>
        <VideoStub label="0:02" />
        <BeatGrid moves={combo.moves} total={combo.beats} />

        {mode === 'teach' ? (
          <div className="rounded-2xl border border-border bg-card p-4">
            <SectionLabel>SHARING</SectionLabel>
            <button onClick={onShare} className="flex w-full items-center gap-3 text-left">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Globe className="size-5" strokeWidth={2.3} />
              </span>
              <span className="flex-1">
                <span className="block text-[15px] font-bold">{visibilityMeta[visibility].label}</span>
                <span className="block text-[13px] text-muted-foreground">{visibilityMeta[visibility].who}</span>
              </span>
              <span className="rounded-full bg-primary px-4 py-2 text-[14px] font-bold text-primary-foreground">
                Share
              </span>
            </button>
            <button
              onClick={() => nav.go('roster')}
              className="mt-4 flex w-full items-center gap-3 border-t border-border pt-4"
            >
              <Users className="size-5 text-primary" strokeWidth={2.3} />
              <span className="flex-1 text-left text-[15px] font-bold">Learners</span>
              <span className="flex -space-x-2">
                {roster.slice(0, 3).map((s) => (
                  <Avatar key={s.id} initial={s.initial} className="size-7 ring-2 ring-card" />
                ))}
              </span>
              <span className="text-[14px] font-semibold tabular-nums text-muted-foreground">{roster.length}</span>
              <ChevronRight className="size-5 text-muted-foreground" />
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card p-4">
            <SectionLabel>LEARNING FROM</SectionLabel>
            <div className="flex items-center gap-3">
              <Avatar initial={teacher.initial} className="size-11" />
              <div className="flex-1">
                <p className="text-[16px] font-bold">{teacher.name}</p>
                <p className="text-[13px] text-muted-foreground">{teacher.handle} · original author</p>
              </div>
              <button
                onClick={() => nav.go('studio')}
                className="rounded-full border border-border px-4 py-1.5 text-[13px] font-bold"
              >
                Studio
              </button>
            </div>
            <button
              onClick={onShare}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-[15px] font-bold text-primary-foreground active:opacity-90"
            >
              <GitFork className="size-4" strokeWidth={2.6} /> Fork &amp; learn this thread
            </button>
          </div>
        )}

        <div>
          <SectionLabel>MOVE THREAD</SectionLabel>
          <MoveThread moves={combo.moves} activeId="m1" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <NavCard Icon={Waypoints} label="History tree" sub="7 forks" onClick={() => nav.go('tree')} />
          <NavCard Icon={Search} label="Discover" sub="public threads" onClick={() => nav.go('discover')} />
        </div>
      </Scroll>
    </>
  )
}

function NavCard({
  Icon,
  label,
  sub,
  onClick,
}: {
  Icon: typeof Waypoints
  label: string
  sub: string
  onClick: () => void
}) {
  return (
    <button onClick={onClick} className="rounded-2xl border border-border bg-card p-4 text-left active:opacity-70">
      <Icon className="size-6 text-primary" strokeWidth={2.2} />
      <p className="mt-3 text-[15px] font-bold">{label}</p>
      <p className="text-[13px] text-muted-foreground">{sub}</p>
    </button>
  )
}

/* ── Infinite history tree ─────────────────────────────────── */
export function TreeScreen({ nav }: { nav: Nav }) {
  return (
    <>
      <Header title="History tree" onBack={nav.back} />
      <Scroll>
        <div>
          <h1 className="text-[26px] font-bold tracking-tight">{combo.title}</h1>
          <p className="text-[14px] text-muted-foreground">Every share and fork, threaded from the origin.</p>
        </div>
        <ol className="relative">
          {historyTree.map((n, i) => {
            const me = n.user === 'You'
            return (
              <li key={n.id} className="relative flex gap-3 pb-5" style={{ marginLeft: n.depth * 22 }}>
                <div className="relative flex w-8 flex-col items-center">
                  {i !== 0 && <span className="absolute -top-5 h-5 w-0.5 bg-border" />}
                  <Avatar
                    initial={n.initial}
                    className={`size-8 ${me ? 'ring-2 ring-primary' : ''}`}
                  />
                  {i !== historyTree.length - 1 && <span className="mt-1 w-0.5 flex-1 bg-border" />}
                </div>
                <div className={`flex-1 rounded-2xl border p-3.5 ${me ? 'border-primary bg-accent' : 'border-border bg-card'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-bold">{n.user}</span>
                    <span className="text-[12px] font-medium tabular-nums text-muted-foreground">{n.when}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <RoleBadge role={n.role} />
                    <span className="text-[13px] font-medium text-muted-foreground">{n.action}</span>
                  </div>
                  <p className="mt-2 text-[14px] font-semibold text-pretty">{n.variant}</p>
                  <p className="text-[12px] font-medium tabular-nums text-muted-foreground">{n.beats} beats</p>
                </div>
              </li>
            )
          })}
        </ol>
      </Scroll>
    </>
  )
}

/* ── Teacher studio (STEEZY-style profile) ─────────────────── */
export function StudioScreen({ nav }: { nav: Nav }) {
  const stats = [
    { n: teacher.combos, l: 'Combos' },
    { n: teacher.learners, l: 'Learners' },
    { n: teacher.landed, l: 'Landed' },
  ]
  return (
    <>
      <Header title={teacher.handle} onBack={nav.back} right={<Share2 className="size-5 text-foreground/70" />} />
      <Scroll>
        <div className="flex items-center gap-4">
          <Avatar initial={teacher.initial} className="size-16 text-[24px]" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-[22px] font-bold tracking-tight">{teacher.name}</h1>
              <RoleBadge role="teacher" />
            </div>
            <p className="text-[13px] leading-snug text-pretty text-muted-foreground">{teacher.bio}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 rounded-2xl border border-border bg-card py-4">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <p className="text-[22px] font-bold tabular-nums text-primary">{s.n}</p>
              <p className="text-[13px] font-medium text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
        <div>
          <SectionLabel>PUBLISHED THREADS</SectionLabel>
          <div className="space-y-3">
            {discover.map((c) => (
              <button
                key={c.id}
                onClick={() => nav.go('combo')}
                className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left active:opacity-70"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-neutral-900 text-primary-foreground">
                  <Play className="size-5" strokeWidth={2.4} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-bold">{c.title}</span>
                  <span className="block text-[13px] text-muted-foreground">
                    {c.moves} moves · {c.beats} beats · {c.learners} learners
                  </span>
                </span>
                <Globe className="size-4 shrink-0 text-primary" strokeWidth={2.4} />
              </button>
            ))}
          </div>
        </div>
      </Scroll>
    </>
  )
}

/* ── Roster / invite ───────────────────────────────────────── */
export function RosterScreen({ nav }: { nav: Nav }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(invite.link).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  const tone = (s: string) => (s === 'Landed' ? 'text-primary' : s === 'New' ? 'text-muted-foreground' : 'text-foreground')
  return (
    <>
      <Header title="Learners" onBack={nav.back} />
      <Scroll>
        <div className="rounded-2xl border border-border bg-card p-4">
          <SectionLabel>INVITE</SectionLabel>
          <div className="flex items-center gap-3">
            <div className="grid size-16 shrink-0 place-items-center rounded-xl border border-border bg-muted">
              <span className="font-mono text-[13px] font-bold tracking-widest text-foreground/70">{invite.code}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-muted-foreground">Class link</p>
              <p className="truncate font-mono text-[14px] font-semibold">{invite.link}</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={copy}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-[14px] font-bold active:opacity-70"
            >
              {copied ? <Check className="size-4 text-primary" strokeWidth={3} /> : <Copy className="size-4" strokeWidth={2.4} />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[14px] font-bold text-primary-foreground active:opacity-80">
              <Send className="size-4" strokeWidth={2.4} /> Send invite
            </button>
          </div>
        </div>
        <div>
          <SectionLabel>{roster.length} LEARNING</SectionLabel>
          <div className="space-y-2.5">
            {roster.map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                <Avatar initial={s.initial} className="size-10" />
                <span className="flex-1 text-[15px] font-bold">{s.name}</span>
                <span className={`text-[13px] font-bold ${tone(s.status)}`}>{s.status}</span>
              </div>
            ))}
            <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-3.5 text-[14px] font-bold text-muted-foreground active:opacity-70">
              <UserPlus className="size-4" strokeWidth={2.4} /> Add learner
            </button>
          </div>
        </div>
      </Scroll>
    </>
  )
}

/* ── Discover / explore ────────────────────────────────────── */
export function DiscoverScreen({ nav }: { nav: Nav }) {
  return (
    <>
      <Header title="Discover" onBack={nav.back} />
      <Scroll>
        <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 text-muted-foreground">
          <Search className="size-5" strokeWidth={2.2} />
          <span className="text-[15px]">Search threads, teachers…</span>
        </div>
        <div>
          <SectionLabel>PUBLIC THREADS</SectionLabel>
          <div className="space-y-3">
            {discover.map((c) => (
              <div key={c.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <Avatar initial={c.initial} className="size-10" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[16px] font-bold">{c.title}</p>
                    <p className="text-[13px] text-muted-foreground">by {c.author}</p>
                  </div>
                  <button
                    onClick={() => nav.go('combo')}
                    className="rounded-full bg-primary px-4 py-2 text-[13px] font-bold text-primary-foreground active:opacity-80"
                  >
                    Learn
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-4 text-[13px] font-semibold text-muted-foreground">
                  <span className="tabular-nums">{c.beats} beats</span>
                  <span className="tabular-nums">{c.moves} moves</span>
                  <span className="ml-auto flex items-center gap-1 text-primary">
                    <Users className="size-4" strokeWidth={2.4} /> {c.learners}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Scroll>
    </>
  )
}
