import type { ReactNode } from 'react'
import { buildings, residents, type FeedRow, type QueueItem } from '@/lib/rollcall'
import { STATE } from '@/lib/states'

const who = (id: string) => residents.find(r => r.id === id)!
const place = (id: string) => { const r = who(id); return `${r.flat}, ${buildings.find(b => b.id === r.buildingId)!.name}` }
const Tag = ({ children }: { children: string }) => <span className="text-meta text-ink-muted border border-rule rounded-[2px] px-1">{children}</span>

export function Rail({ quakeAt, queue, feed, act, placements }: {
  placements: ReactNode; quakeAt: string | null; queue: QueueItem[]; feed: FeedRow[]; act: (id: string, p: Partial<QueueItem>) => void
}) {
  const open = queue.filter(q => !q.dismissed)
  return (
    <aside className="bg-white border-l border-rule overflow-y-auto">
      <section className="p-6 border-b border-rule">
        <h2 className="text-rail font-semibold">Needs you <span className="text-ink-muted">{open.filter(q => !q.sent).length}</span></h2>
        {open.length === 0 && (
          <p className="text-row text-ink-muted mt-3">
            {quakeAt ? 'Nothing needs you. 0 people waiting for a decision.' : 'Nothing needs you yet. Start the roll call with Quake: M6.8.'}
          </p>
        )}
        <ul className="mt-3 divide-y divide-rule">
          {open.map(q => (
            <li key={q.id} className="py-3">
              <div className="text-row font-semibold text-trapped">{STATE.trapped.shape} Trapped: {q.people} {q.people === 1 ? 'person' : 'people'}</div>
              <div className="text-row">{place(q.residentId)}</div>
              <div className="text-meta text-ink-muted">Simulated call, {q.at}</div>
              {q.sent ? <div className="text-row mt-2">Rescue team sent {q.at}, approved by you</div> : (
                <div className="flex gap-3 mt-2">
                  <button className="bg-ink text-white rounded-[4px] px-4 py-2 text-row font-semibold" onClick={() => act(q.id, { sent: true })}>Send rescue team</button>
                  <button className="text-row underline" onClick={() => act(q.id, { dismissed: true })}>Not now</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
      {placements}
      <section className="p-6 border-b border-rule">
        <h2 className="text-rail font-semibold">Live call</h2>
        <p className="text-row text-ink-muted mt-2">Judge call in the warden's cloned voice. This call says it is automated.</p>
        {/* FAKE: no agent wired yet. t2b-spike hooks this event and reports statuses via 'aftershock:status'. */}
        <button className="mt-3 border border-ink rounded-[4px] px-4 py-2 text-row font-semibold" onClick={() => window.dispatchEvent(new CustomEvent('aftershock:start-call'))}>Start live call</button>
      </section>
      <section className="p-6">
        <h2 className="text-rail font-semibold">Calls</h2>
        {feed.length === 0 && <p className="text-row text-ink-muted mt-2">No calls yet.</p>}
        <ul className="mt-2 divide-y divide-rule">
          {feed.map(f => (
            <li key={f.id} className="py-2 text-row flex flex-wrap gap-x-2 items-baseline">
              <span className="text-ink-muted">{f.at}</span><span>{place(f.residentId)}</span>
              <b>{STATE[f.state].word}</b><Tag>{f.source}</Tag>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
