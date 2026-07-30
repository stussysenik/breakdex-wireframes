'use client'

import { useState } from 'react'
import { combo, discover } from '@/lib/breakdex-data'
import { Avatar, BeatGrid, Chip, MoveThread, VideoStub } from './ui'
import { Header } from './chrome'
import { Check, GitBranch, Globe, Plus, Share2, Users } from 'lucide-react'

export function PublicCombo({
  mode,
  onBack,
  onShare,
  goTree,
}: {
  mode: 'teach' | 'learn'
  onBack: () => void
  onShare: () => void
  goTree: () => void
}) {
  const [added, setAdded] = useState(false)
  const learners = discover[0].learners

  return (
    <div className="relative flex h-full flex-col">
      <Header
        onBack={onBack}
        right={
          <button onClick={onShare} className="grid size-9 place-items-center rounded-full bg-muted text-foreground">
            <Share2 className="size-5" strokeWidth={2.3} />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="mb-3 flex items-center gap-2">
          <Chip tone="primary">
            <Globe className="size-3.5" /> Public
          </Chip>
          <Chip tone="ghost">{mode === 'teach' ? 'Your thread' : 'Lesson'}</Chip>
        </div>

        <h1 className="text-[30px] font-bold leading-none tracking-tight">{combo.title}</h1>

        <button onClick={goTree} className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-card p-2.5 pr-4 text-left">
          <Avatar initial="K" className="size-10" />
          <div className="flex-1">
            <p className="text-[15px] font-bold leading-tight">{combo.author}</p>
            <p className="text-[13px] text-muted-foreground">{combo.handle}</p>
          </div>
          <span className="flex items-center gap-1 text-[13px] font-semibold text-muted-foreground">
            <Users className="size-4" /> {learners}
          </span>
          <GitBranch className="size-4 text-primary" />
        </button>

        <div className="mt-4">
          <VideoStub label="0:02" />
        </div>

        <div className="mt-5">
          <BeatGrid moves={combo.moves} total={combo.beats} />
        </div>

        <div className="mt-6 mb-3 flex items-baseline justify-between">
          <h2 className="text-[15px] font-bold tracking-widest text-muted-foreground">THREAD · {combo.moves.length} MOVES</h2>
          <span className="text-[13px] font-semibold text-primary">Step 1 of {combo.moves.length}</span>
        </div>
        <MoveThread moves={combo.moves} activeId="m1" />

        <button
          onClick={goTree}
          className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-dashed border-primary/40 bg-accent/60 p-3.5"
        >
          <GitBranch className="size-5 text-primary" />
          <span className="flex-1 text-left text-[14px] font-semibold text-pretty">
            This thread has been forked 5 times. See the history tree.
          </span>
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 border-t border-border/60 bg-background/90 px-5 pt-3 pb-8 backdrop-blur">
        {mode === 'learn' ? (
          <button
            onClick={() => setAdded(true)}
            className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-[16px] font-bold ${added ? 'bg-accent text-primary' : 'bg-primary text-primary-foreground'}`}
          >
            {added ? (
              <>
                <Check className="size-5" strokeWidth={3} /> Added to your Dex — you&apos;re on the tree
              </>
            ) : (
              <>
                <Plus className="size-5" strokeWidth={3} /> Add to my Dex
              </>
            )}
          </button>
        ) : (
          <button
            onClick={onShare}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-[16px] font-bold text-primary-foreground"
          >
            <Share2 className="size-5" strokeWidth={2.6} /> Share this thread
          </button>
        )}
      </div>
    </div>
  )
}
