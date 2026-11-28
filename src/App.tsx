import { useEffect } from 'react'
import { useRollCall } from '@/lib/rollcall'
import { Register } from '@/components/Register'
import { RosterMap } from '@/components/RosterMap'
import { Rail } from '@/components/Rail'
import { usePlacements } from '@/lib/placements'
import { PlacementPanel } from '@/components/PlacementPanel'
import { play } from '@/lib/sfx'
import { STATE } from '@/lib/states'

import { BriefingPage } from '@/pages/h/BriefingPage'

export default function App() {
  const m = location.pathname.match(/^\/h\/(\w+)/)
  return m ? <BriefingPage householdId={m[1]} /> : <Console />
}

function Console() {
  const r = useRollCall()
  const p = usePlacements(r.quakeAt)
  useEffect(() => { if (r.quakeAt && r.counts.unknown < 340) play('tick') }, [r.counts.unknown, r.quakeAt]) // throttled in sfx.ts
  return (
    <div className="h-screen grid grid-rows-[auto_auto_1fr] bg-paper text-ink">
      <header className="flex items-center justify-between px-6 py-3 border-b border-rule">
        <div className="flex items-baseline gap-4">
          <span className="text-title font-semibold">Aftershock</span>
          <span className="text-body text-ink-muted">Arnold Circus block, Shoreditch</span>
          {p.plan.version > 0 && <span className="text-body">Plan version {p.plan.version}, updated {p.plan.updatedAt}</span>}
        </div>
        <div className="flex items-center gap-4">
        <span className="flex items-center gap-2">
          <button className="text-meta underline" onClick={async () => { await p.reset(); location.reload() }}>Reset demo</button>
          <span className="text-meta text-ink-muted border border-rule rounded-[2px] px-1">Demo</span>
        </span>
        {r.quakeAt
          ? <span className="text-body">M6.8 at {r.quakeAt}, {r.damaged.size} buildings damaged</span>
          : <button className="bg-ink text-white rounded-[4px] px-5 py-2 text-body font-semibold" onClick={() => { play('quake'); r.quake() }}>Quake: M6.8</button>}
        </div>
      </header>
      <Register status={r.status} counts={r.counts} />
      <div className="grid grid-cols-[1fr_440px] min-h-0">
        <div className="relative min-h-0">
          <RosterMap status={r.status} damaged={r.damaged} />
          <div className="absolute bottom-3 left-3 z-[500] bg-white border border-rule rounded-[6px] px-3 py-2 text-meta flex gap-3">
            {(['safe', 'injured', 'trapped', 'unreachable', 'unknown'] as const).map(k => <span key={k}>{STATE[k].shape} {STATE[k].word}</span>)}
          </div>
          {p.plan.version > 0 && (
            <div className="absolute bottom-3 right-3 z-[500] flex items-center gap-2">
              <button className="bg-white border border-ink rounded-[4px] px-3 py-2 text-row font-semibold" onClick={p.withdraw}>Provider withdraws room</button>
              <span className="text-meta text-ink-muted border border-rule rounded-[2px] px-1 bg-white">Demo</span>
            </div>
          )}
        </div>
        <Rail placements={<PlacementPanel plan={p.plan} approve={(id: string) => { play('chime'); p.approve(id) }} />} quakeAt={r.quakeAt} queue={r.queue} feed={r.feed} act={r.act} />
      </div>
    </div>
  )
}
