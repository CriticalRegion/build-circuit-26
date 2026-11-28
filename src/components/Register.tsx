import { buildings, residents, type Shown } from '@/lib/rollcall'
import { STATE } from '@/lib/states'
import type { StatusState } from '@contracts/types'

const judge = 'r007' // FAKE: judge's resident from scenario.json, outlined in Ink

export function Register({ status, counts }: { status: Record<string, Shown>; counts: Record<StatusState, number> }) {
  return (
    <div className="grid grid-cols-[260px_1fr] border-b border-rule bg-white">
      <div className="p-6 border-r border-rule">
        <div className="text-meta text-ink-muted">Unaccounted</div>
        <div className="font-mono text-counter leading-none font-semibold tabular-nums" aria-live="polite">{counts.unknown}</div>
        <div className="text-meta text-ink-muted mt-1">of {residents.length} residents</div>
      </div>
      <div className="p-4 min-w-0">
        <div className="flex flex-wrap gap-x-4 gap-y-3">
          {buildings.map(b => (
            <div key={b.id}>
              <div className="flex flex-wrap gap-[2px] max-w-[150px]">
                {residents.filter(r => r.buildingId === b.id).map(r => {
                  const s = STATE[status[r.id] ?? 'unknown']
                  return (
                    <span key={r.id} title={`${r.name}, ${r.flat}: ${s.word}`} aria-label={`${r.name}: ${s.word}`}
                      className={`size-[10px] rounded-[2px] transition-colors duration-150 ${s.bg} ${r.id === judge ? 'outline outline-2 outline-ink outline-offset-1' : ''}`} />
                  )
                })}
              </div>
              <div className="text-meta text-ink-muted mt-1">{b.name.replace(' House', '')}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-meta">
          {(['safe', 'injured', 'trapped', 'unreachable', 'unknown'] as StatusState[]).map(k => (
            <span key={k}>{STATE[k].shape} {STATE[k].word} <b>{counts[k]}</b></span>
          ))}
        </div>
      </div>
    </div>
  )
}
