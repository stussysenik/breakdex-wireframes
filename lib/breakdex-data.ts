// One shared combo threaded across the whole app.
// A move = one unit of video. A combo = a thread of connected move-dots.

export type Move = {
  id: string
  name: string
  beats: number
  category: string
  color: string
}

export type Combo = {
  id: string
  title: string
  author: string
  handle: string
  beats: number
  moves: Move[]
}

export const combo: Combo = {
  id: 'test-battle',
  title: 'TEST BATTLE',
  author: 'Kelo',
  handle: '@kelo',
  beats: 15,
  moves: [
    { id: 'm1', name: 'signature nike thread freeze', beats: 4, category: 'Freezes', color: '#8b5cf6' },
    { id: 'm2', name: 'reverse torch spin', beats: 4, category: 'Power Moves', color: '#ef4444' },
    { id: 'm3', name: 'ufo → flare → halo', beats: 4, category: 'Power Moves', color: '#ef4444' },
    { id: 'm4', name: 'lock-thread', beats: 3, category: 'Footwork', color: '#2563eb' },
  ],
}

// Nodes on the infinite history tree. depth = indentation of the branch.
export type Role = 'teacher' | 'student'
export type TreeNode = {
  id: string
  user: string
  initial: string
  role: Role
  action: string
  variant: string
  beats: number
  when: string
  depth: number
}

export const historyTree: TreeNode[] = [
  { id: 't1', user: 'Kelo', initial: 'K', role: 'teacher', action: 'created', variant: 'TEST BATTLE', beats: 15, when: '1mo ago', depth: 0 },
  { id: 't2', user: 'Kelo', initial: 'K', role: 'teacher', action: 'shared publicly', variant: 'TEST BATTLE', beats: 15, when: '1mo ago', depth: 0 },
  { id: 't3', user: 'Mika', initial: 'M', role: 'student', action: 'learned & forked', variant: 'TEST BATTLE · slow ending', beats: 16, when: '3w ago', depth: 1 },
  { id: 't4', user: 'Mika', initial: 'M', role: 'teacher', action: 'taught beginner class', variant: 'TEST BATTLE · slow ending', beats: 16, when: '2w ago', depth: 2 },
  { id: 't5', user: 'Ren', initial: 'R', role: 'student', action: 'learned & forked', variant: 'TEST BATTLE · double halo', beats: 18, when: '1w ago', depth: 1 },
  { id: 't6', user: 'Ren', initial: 'R', role: 'teacher', action: 're-shared publicly', variant: 'TEST BATTLE · double halo', beats: 18, when: '4d ago', depth: 1 },
  { id: 't7', user: 'You', initial: 'Y', role: 'student', action: 'learning now', variant: 'TEST BATTLE · double halo', beats: 18, when: 'today', depth: 2 },
]

export type Student = { id: string; name: string; initial: string; status: string }
export const roster: Student[] = [
  { id: 's1', name: 'Mika', initial: 'M', status: 'Landed' },
  { id: 's2', name: 'Ren', initial: 'R', status: 'Practicing' },
  { id: 's3', name: 'Dae', initial: 'D', status: 'New' },
  { id: 's4', name: 'Sol', initial: 'S', status: 'Practicing' },
]

export type PublicCombo = { id: string; title: string; author: string; initial: string; beats: number; moves: number; learners: number }
export const discover: PublicCombo[] = [
  { id: 'd1', title: 'TEST BATTLE', author: 'Kelo', initial: 'K', beats: 15, moves: 4, learners: 42 },
  { id: 'd2', title: 'windmill entry drills', author: 'Aria', initial: 'A', beats: 8, moves: 3, learners: 128 },
  { id: 'd3', title: 'flare → airflare thread', author: 'Nø', initial: 'N', beats: 12, moves: 5, learners: 87 },
  { id: 'd4', title: 'toprock foundations', author: 'Beep', initial: 'B', beats: 16, moves: 6, learners: 311 },
]

// Visibility of a combo — the single toggle that decides who can open it.
export type Visibility = 'private' | 'invite' | 'public'
export const visibilityMeta: Record<Visibility, { label: string; who: string }> = {
  private: { label: 'Private', who: 'Only you' },
  invite: { label: 'Invite only', who: 'People with the link' },
  public: { label: 'Public', who: 'Anyone · in Discover + Studio' },
}

// The person whose Studio you land in. Same shape teaches or learns.
export type Profile = {
  name: string
  handle: string
  initial: string
  bio: string
  combos: number
  learners: number
  landed: number
}
export const teacher: Profile = {
  name: 'Kelo',
  handle: '@kelo',
  initial: 'K',
  bio: 'bboy · opatow flava · teaching threads not just moves',
  combos: 12,
  learners: 340,
  landed: 88,
}
export const invite = { code: 'KELO-TB15', link: 'breakdex.app/c/test-battle' }
