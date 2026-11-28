import { useEffect, useState } from 'react'
import { hhName, loadPlan, roomById, roomLabel, usePlanRead, type Step } from '@/lib/placements'
import { supabase } from '@/lib/supabase'

const KEY = 'aftershock:plan'
const TRANSPORT: Record<string, string> = {
  none: 'You can walk there.', provider_pickup: 'The hotel sends a car to collect you.', volunteer_lift: 'A volunteer collects you from your building.',
}
// shortcut: English only. DESIGN.md wants the household language too; add strings per Lang when t5 lands.
export function BriefingPage({ householdId }: { householdId: string }) {
  const plan = usePlanRead()
  const [override, setOverride] = useState<Step | null>(null)
  const seenKey = `aftershock:seen:${householdId}`
  const found = plan.items.find(i => i.householdId === householdId && i.state === 'active' && i.step !== 'proposed')
  // shortcut: in live mode the button only moves this page; writing record_ack from the page is a later step.
  const live = found && override ? { ...found, step: override } : found
  const first = sessionStorage.getItem(seenKey)
  useEffect(() => { if (live && !first) sessionStorage.setItem(seenKey, live.roomId) }, [live, first, seenKey])
  const set = (step: Step) => {
    setOverride(step)
    if (supabase) return
    const p = loadPlan()
    p.items = p.items.map(i => i.householdId === householdId && i.state === 'active' ? { ...i, step } : i)
    localStorage.setItem(KEY, JSON.stringify(p))
  }
  const changed = live && first && first !== live.roomId

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="px-6 py-4 border-b border-rule bg-white text-body font-semibold">Aftershock, Hackney Council</header>
      {changed && <p className="bg-ink text-white px-6 py-3 text-body" role="alert">
        Your place has changed. Go to the new address below, not <s>{roomLabel(roomById(first))}</s>.</p>}
      <div className="max-w-5xl mx-auto p-6 grid gap-8 md:grid-cols-[1fr_360px]">
        {!live ? (
          <p className="text-body">We are finding you a room. Stay where you are safe. This page will update, you do not need to refresh.</p>
        ) : (() => {
          const room = roomById(live.roomId)
          const rows: [string, string][] = [
            ['Go to', room.checkin], ['Getting there', TRANSPORT[live.transport]],
            ['Room', `${room.accessible ? 'Step-free, ' : ''}sleeps ${room.capacity}`],
          ]
          return <>
            <div>
              <h1 className="text-title font-semibold">Your place tonight</h1>
              <p className="text-display font-semibold mt-2 leading-tight">{roomLabel(room).split(', room')[0]}</p>
              <dl className="mt-6 grid grid-cols-[8rem_1fr] gap-y-3 text-body">
                {rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-muted">{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className="mt-8">
                {live.step === 'arrived'
                  ? <p className="text-body">Arrived {plan.updatedAt}. Welcome, show this page at the desk if asked.</p>
                  : live.step === 'onway'
                    ? <button className="bg-ink text-white rounded-[4px] px-6 py-3 text-body font-semibold" onClick={() => set('arrived')}>I've arrived</button>
                    : <button className="bg-ink text-white rounded-[4px] px-6 py-3 text-body font-semibold" onClick={() => set('onway')}>I'm on my way</button>}
              </div>
              <p className="text-meta text-ink-muted mt-6">Plan version {plan.version}, updated {plan.updatedAt}. If this changes we will text you and this page will update.</p>
            </div>
            <div>
              {/* FAKE: no real render yet; t5-briefings supplies the VEED video URL. */}
              <div className="aspect-[9/16] bg-wash rounded-[6px] grid place-items-center p-6 text-center text-row text-ink-muted">
                {plan.briefing[householdId]?.state === 'ready' ? 'Video ready' : `${hhName(householdId)}'s warden is recording your message. Everything beside this is already confirmed.`}
              </div>
              <p className="text-meta text-ink-muted mt-2">Message from your building warden</p>
            </div>
          </>
        })()}
      </div>
    </main>
  )
}
