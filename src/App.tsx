import { useRollCall } from '@/lib/rollcall'
import { Register } from '@/components/Register'
import { RosterMap } from '@/components/RosterMap'
import { Rail } from '@/components/Rail'
import { STATE } from '@/lib/states'

export default function App() {
  const r = useRollCall()
  return (
    <div className="h-screen grid grid-rows-[auto_auto_1fr] bg-paper text-ink">
      <header className="flex items-center justify-between px-6 py-3 border-b border-rule">
        <div className="flex items-baseline gap-4">
          <span className="text-title font-semibold">Aftershock</span>
          <span className="text-body text-ink-muted">Arnold Circus block, Shoreditch</span>
        </div>
        {r.quakeAt
          ? <span className="text-body">M6.8 at {r.quakeAt}, {r.damaged.size} buildings damaged</span>
          : <button className="bg-ink text-white rounded-[4px] px-5 py-2 text-body font-semibold" onClick={r.quake}>Quake: M6.8</button>}
      </header>
      <Register status={r.status} counts={r.counts} />
      <div className="grid grid-cols-[1fr_440px] min-h-0">
        <div className="relative min-h-0">
          <RosterMap status={r.status} damaged={r.damaged} />
          <div className="absolute bottom-3 left-3 z-[500] bg-white border border-rule rounded-[6px] px-3 py-2 text-meta flex gap-3">
            {(['safe', 'injured', 'trapped', 'unreachable', 'unknown'] as const).map(k => <span key={k}>{STATE[k].shape} {STATE[k].word}</span>)}
          </div>
        </div>
        <Rail quakeAt={r.quakeAt} queue={r.queue} feed={r.feed} act={r.act} />
      </div>
    </div>
  )
}
