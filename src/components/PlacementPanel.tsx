import { useState } from 'react'
import householdsJson from '@contracts/fixtures/households.json'
import type { Household } from '@contracts/types'
import { useRollCall as useCall } from '@/lib/agent/RollCall'
import scenario from '@contracts/fixtures/scenario.json'
import { flat, hhName, hhSize, roomById, roomLabel, type Item, type Plan, type Step } from '@/lib/placements'

const STEPS: [Step, string][] = [['proposed', 'Proposed'], ['approved', 'Approved'], ['sent', 'Briefing sent'], ['onway', 'On their way'], ['arrived', 'Arrived']]
const word = (i: Item) => i.state === 'needs_new' ? 'Needs a new place' : i.state === 'replaced' ? 'Replaced' : STEPS.find(s => s[0] === i.step)![1]
const List = ({ title, rows }: { title: string; rows: { t: string; ok?: boolean }[] }) => (
  <div className="mt-3">
    <div className="text-row font-semibold">{title}</div>
    <ul className="text-row">{rows.map((r, k) => <li key={k}>{r.ok === undefined ? '' : r.ok ? '✓ ' : '- '}{r.t}</li>)}</ul>
  </div>
)

export function PlacementPanel({ plan, approve }: { plan: Plan; approve: (hid: string) => void }) {
  const [sel, setSel] = useState<string | null>(null)
  const call = useCall()
  const [callErr, setCallErr] = useState<string | null>(null)
  if (!plan.version) return <section className="p-6 border-b border-rule"><h2 className="text-rail font-semibold">Displaced households</h2>
    <p className="text-row text-ink-muted mt-2">No displaced households yet. Households appear here when a damaged building's roll call finishes.</p></section>

  const active = plan.items.filter(i => i.state === 'active')
  const ids = [...new Set(plan.items.map(i => i.householdId))]
  const pending = active.filter(i => i.step === 'proposed')
  // The judge's household comes first in the demo; otherwise the first proposal waiting for approval.
  const cur = sel ?? (pending.find(i => i.householdId === scenario.judgeHouseholdId) ?? pending[0])?.householdId ?? ids[0]
  const mine = plan.items.filter(i => i.householdId === cur)
  const live = mine.find(i => i.state === 'active')
  const old = mine.filter(i => i.state !== 'active')
  const b = plan.briefing[cur]
  const stepIx = live ? STEPS.findIndex(s => s[0] === live.step) : -1
  return (
    <section className="p-6 border-b border-rule">
      {plan.notice && <p className="text-row font-semibold bg-ink text-white rounded-[4px] px-3 py-2 mb-4" role="status">{plan.notice}</p>}
      <h2 className="text-rail font-semibold">Displaced households <span className="text-ink-muted">{ids.length}</span></h2>
      <ul className="mt-2 divide-y divide-rule max-h-48 overflow-y-auto">
        {ids.map(id => {
          const it = plan.items.filter(i => i.householdId === id).at(-1)!
          return <li key={id}><button onClick={() => setSel(id)} className={`w-full text-left py-2 px-1 text-row flex justify-between ${id === cur ? 'bg-wash' : ''}`}>
            <span>{hhName(id)}, {hhSize(id)}</span><span className={it.state === 'needs_new' ? 'text-trapped font-semibold' : 'text-ink-muted'}>{it.state === 'needs_new' ? '! ' : ''}{word(it)}</span></button></li>
        })}
        {plan.unplaced.map(id => <li key={id} className="py-2 text-row text-trapped">No room for {hhName(id)}, {hhSize(id)}. Call a provider or split the household.</li>)}
      </ul>

      <div className="mt-5 border-t border-rule pt-4">
        <div className="text-rail font-semibold">{hhName(cur)}, {hhSize(cur)} {hhSize(cur) === 1 ? 'person' : 'people'}, {flat(cur)}</div>
        {old.map(o => <div key={o.at + o.roomId} className="text-row text-ink-muted line-through">{word(o)}: {roomLabel(roomById(o.roomId))}</div>)}
        {live ? <>
          <div className="text-row mt-1">{live.step === 'proposed' ? 'Proposed' : 'Placed'}: {roomLabel(roomById(live.roomId))}</div>
          <ol className="flex flex-wrap gap-x-2 text-meta mt-2">{STEPS.map(([k, l], n) => <li key={k} className={n <= stepIx ? 'font-semibold' : 'text-ink-muted'}>{n > 0 ? '> ' : ''}{l}</li>)}</ol>
          <List title="Must have" rows={live.reasons.mustHave.map(r => ({ t: r.label, ok: r.ok }))} />
          <List title="Preferences" rows={live.reasons.preferences.map(r => ({ t: r.label, ok: r.ok }))} />
          <List title="Why not the others" rows={live.reasons.rejected.map(r => ({ t: `${r.room}: ${r.why}` }))} />
          {live.step === 'proposed' && <button className="mt-4 bg-ink text-white rounded-[4px] px-4 py-2 text-row font-semibold" onClick={() => { setSel(cur); approve(cur) }}>Approve placement</button>}
          {(live.step === 'approved' || live.step === 'sent') && (
            <div className="mt-4">
              <button className="border border-ink rounded-[4px] px-4 py-2 text-row font-semibold disabled:opacity-50" disabled={call.status !== 'disconnected'}
                onClick={() => {
                  setCallErr(null)
                  try {
                    const hh = (householdsJson as Household[]).find(h => h.id === cur)!
                    call.startAck(hh, { id: live.placementId, householdId: cur, roomId: live.roomId, status: 'approved', transport: live.transport as 'none', approvedBy: 'coordinator', at: new Date().toISOString() }, roomById(live.roomId))
                  } catch (e) { setCallErr(e instanceof Error ? e.message : String(e)) }
                }}>Call to confirm they can get there</button>
              {callErr && <p className="text-row text-trapped mt-1" role="alert">{callErr}</p>}
            </div>
          )}
          {live.step === 'onway' && <p className="mt-4 text-row">Acknowledged: {hhName(cur)} confirmed where they are going and that they can get there.</p>}
          <div className="mt-4 text-row"><b>Briefing video</b>{' '}
            {!b ? <span className="text-ink-muted">Not queued</span> : b.state === 'failed' ? 'The video did not render. The written briefing was sent instead.' : b.state === 'ready' ? `Ready. Sent to ${hhName(cur)}'s phone` : `Rendering, 0:${String(b.elapsed).padStart(2, '0')}`}
            {b?.state === 'rendering' && <progress className="block w-full h-2 mt-1 appearance-none rounded-[2px] overflow-hidden [&::-webkit-progress-bar]:bg-wash [&::-webkit-progress-value]:bg-ink [&::-moz-progress-bar]:bg-ink" max={10} value={b.elapsed} />}
          </div>
        </> : <p className="text-row text-trapped mt-1">! Needs a new place. Finding rooms.</p>}
      </div>
    </section>
  )
}
