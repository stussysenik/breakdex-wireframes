'use client'

import { useState } from 'react'
import { ChevronRight, Waypoints } from 'lucide-react'
import type { Visibility } from '@/lib/breakdex-data'
import { combo } from '@/lib/breakdex-data'
import { PhoneFrame, StatusBar, Header, TabBar } from '@/components/breakdex/chrome'
import { ShareSheet } from '@/components/breakdex/share-sheet'
import {
  ComboScreen,
  TreeScreen,
  StudioScreen,
  RosterScreen,
  DiscoverScreen,
} from '@/components/breakdex/screens'

type Screen = 'home' | 'combo' | 'tree' | 'studio' | 'roster' | 'discover'

export default function Page() {
  const [stack, setStack] = useState<Screen[]>(['home'])
  const [mode, setMode] = useState<'teach' | 'learn'>('teach')
  const [vis, setVis] = useState<Visibility>('public')
  const [sheet, setSheet] = useState(false)

  const screen = stack[stack.length - 1]
  const push = (s: Screen) => setStack((p) => [...p, s])
  const back = () => setStack((p) => (p.length > 1 ? p.slice(0, -1) : p))
  const reset = () => setStack(['home'])
  const nav = { back, go: (s: 'tree' | 'studio' | 'roster' | 'discover' | 'combo') => push(s) }

  return (
    <PhoneFrame>
      <StatusBar />

      {screen === 'home' && <Home onOpen={() => push('combo')} onDiscover={() => push('discover')} />}
      {screen === 'combo' && (
        <ComboScreen mode={mode} setMode={setMode} visibility={vis} onShare={() => setSheet(true)} nav={nav} />
      )}
      {screen === 'tree' && <TreeScreen nav={nav} />}
      {screen === 'studio' && <StudioScreen nav={nav} />}
      {screen === 'roster' && <RosterScreen nav={nav} />}
      {screen === 'discover' && <DiscoverScreen nav={nav} />}

      <TabBar active={screen === 'home' ? 'dex' : 'dex'} onHome={reset} />

      <ShareSheet
        open={sheet}
        onClose={() => setSheet(false)}
        mode={mode}
        setMode={setMode}
        vis={vis}
        setVis={setVis}
        goRoster={() => {
          setSheet(false)
          push('roster')
        }}
        goTree={() => {
          setSheet(false)
          push('tree')
        }}
        goPublic={() => {
          setSheet(false)
          push(mode === 'teach' ? 'studio' : 'tree')
        }}
      />
    </PhoneFrame>
  )
}

/* Breakdex landing — entry into the shared thread. */
function Home({ onOpen, onDiscover }: { onOpen: () => void; onDiscover: () => void }) {
  return (
    <>
      <Header title="Breakdex" />
      <div className="flex flex-1 flex-col justify-center gap-4 px-5 pb-10">
        <p className="text-center text-[14px] font-medium text-muted-foreground text-pretty">
          A move is one video. A combo is a thread of moves — shared as an infinite history tree.
        </p>

        <button
          onClick={onOpen}
          className="rounded-3xl border border-border bg-card p-6 text-left active:opacity-70"
        >
          <span className="text-[13px] font-bold tracking-widest text-muted-foreground">FEATURED THREAD</span>
          <span className="mt-1 block text-[30px] font-bold tracking-tight">{combo.title}</span>
          <span className="mt-1 block text-[14px] text-muted-foreground">
            {combo.author} · {combo.moves.length} moves · {combo.beats} beats
          </span>
          <span className="mt-4 flex items-center gap-1 text-[15px] font-bold text-primary">
            Open thread <ChevronRight className="size-4" strokeWidth={2.6} />
          </span>
        </button>

        <button
          onClick={onDiscover}
          className="flex items-center gap-3 rounded-3xl border border-border bg-card p-5 text-left active:opacity-70"
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Waypoints className="size-6" strokeWidth={2.2} />
          </span>
          <span className="flex-1">
            <span className="block text-[17px] font-bold">Discover</span>
            <span className="block text-[13px] text-muted-foreground">Public threads from teachers</span>
          </span>
          <ChevronRight className="size-5 text-muted-foreground" />
        </button>
      </div>
    </>
  )
}
