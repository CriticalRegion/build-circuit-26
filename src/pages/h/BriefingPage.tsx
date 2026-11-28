import { useEffect, useState } from 'react'
import { Play } from 'lucide-react'
import { hhName, loadPlan, roomById, roomLabel, usePlanRead, type Step } from '@/lib/placements'
import { supabase } from '@/lib/supabase'

const KEY = 'aftershock:plan'
const TRANSPORT: Record<string, string> = {
  none: 'You can walk there.', provider_pickup: 'The hotel sends a car to collect you.', volunteer_lift: 'A volunteer collects you from your building.',
}
// shortcut: these labels are English only; the briefing text itself is shown in the household's language.
// Latest rendered briefing for this household (live mode). Polls every 5 s until a video or
// audio file exists; offline mode has no rows, so the placeholder stays.
function useBriefingMedia(householdId: string) {
  const [media, setMedia] = useState<{ video: string | null; audio: string | null; script: string; language: string } | null>(null)
  useEffect(() => {
    if (!supabase) return
    const sb = supabase
    let stop = false
    const load = async () => {
      const { data } = await sb.from('briefings').select('video_url, audio_url, status, script, language')
        .eq('household_id', householdId).order('at', { ascending: false }).limit(1)
      const b = data?.[0]
      if (!stop) setMedia(b ? { video: b.video_url, audio: b.audio_url, script: b.script, language: b.language } : null)
    }
    load()
    const t = setInterval(load, 5000)
    return () => { stop = true; clearInterval(t) }
  }, [householdId])
  return media
}

export function BriefingPage({ householdId }: { householdId: string }) {
  const plan = usePlanRead()
  const media = useBriefingMedia(householdId)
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
      <header className="border-b border-rule bg-white"><div className="max-w-5xl mx-auto h-14 flex items-center px-6 text-row font-semibold">Aftershock, Hackney Council</div></header>
      {changed && <div className="bg-ink text-white" role="alert"><p className="max-w-5xl mx-auto px-6 py-4 text-body font-semibold">
        Your place has changed. Go to the new address below, not <s className="font-normal">{roomLabel(roomById(first))}</s>.</p></div>}
      <div className="max-w-5xl mx-auto px-6 py-8 md:py-12 grid gap-8 md:gap-12 md:grid-cols-[1fr_320px]">
        {!live ? (
          <p className="text-body max-w-prose">We are finding you a room. Stay where you are safe. This page will update, you do not need to refresh.</p>
        ) : (() => {
          const room = roomById(live.roomId)
          const rows: [string, string][] = [
            ['Go to', room.checkin], ['Getting there', TRANSPORT[live.transport]],
            ['Room', `${room.accessible ? 'Step-free, ' : ''}sleeps ${room.capacity}`],
          ]
          return <>
            <div>
              <h1 className="text-rail md:text-title font-semibold text-ink-muted leading-tight">Your place tonight</h1>
              <p className="text-title md:text-display font-semibold mt-2 leading-tight">{roomLabel(room).split(', room')[0]}</p>
              <dl className="mt-8 border-t border-rule text-body">
                {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_1fr] md:grid-cols-[9rem_1fr] gap-x-4 py-3 border-b border-rule"><dt className="text-ink-muted">{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className="mt-8">
                {live.step === 'arrived'
                  ? <p className="text-body font-semibold">Arrived {plan.updatedAt}. Welcome, show this page at the desk if asked.</p>
                  : live.step === 'onway'
                    ? <button className="btn btn-primary w-full md:w-auto" onClick={() => set('arrived')}>I've arrived</button>
                    : <button className="btn btn-primary w-full md:w-auto" onClick={() => set('onway')}>I'm on my way</button>}
              </div>
              {media && media.language !== 'en' && <p dir="auto" lang={media.language} className="text-body mt-6 pt-6 border-t border-rule max-w-prose">{media.script}</p>}
              <p className="text-meta text-ink-muted mt-6 max-w-prose">Plan version {plan.version}, updated {plan.updatedAt}. If this changes we will text you and this page will update.</p>
            </div>
            <figure className="max-w-[240px] md:max-w-none">
              {media?.video
                ? <video key={media.video} src={media.video} controls playsInline preload="metadata"
                    className="aspect-[9/16] w-full bg-wash border border-rule rounded-[6px] object-cover" />
                : <div className="aspect-[9/16] bg-wash border border-rule rounded-[6px] flex flex-col items-center justify-center gap-3 p-6 text-center text-row text-ink-muted">
                    {media?.audio
                      ? <><Play size={20} strokeWidth={1.75} aria-hidden /><audio src={media.audio} controls className="w-full" /></>
                      : plan.briefing[householdId]?.state === 'ready'
                        ? <><Play size={20} strokeWidth={1.75} aria-hidden />Video ready</>
                        : `${hhName(householdId)}'s warden is recording your message. Everything beside this is already confirmed.`}
                  </div>}
              <figcaption className="text-meta text-ink-muted mt-2">Message from your building warden</figcaption>
            </figure>
          </>
        })()}
      </div>
    </main>
  )
}
