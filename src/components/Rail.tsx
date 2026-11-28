import type { ReactNode } from 'react'
import { buildings, residents, type FeedRow, type QueueItem } from '@/lib/rollcall'
import { LiveCallCard } from '@/components/LiveCallCard'
import { ReunionCard } from '@/components/ReunionCard'
import { STATE } from '@/lib/states'
import { Heading } from '@/components/Heading'

const who = (id: string) => residents.find(r => r.id === id)!
const place = (id: string) => { const r = who(id); return `${r.flat}, ${buildings.find(b => b.id === r.buildingId)!.name}` }
const Tag = ({ children }: { children: string }) => <span className="tag">{children}</span>
export function Rail({ quakeAt, queue, feed, act, placements }: {
  placements: ReactNode; quakeAt: string | null; queue: QueueItem[]; feed: FeedRow[]; act: (id: string, p: Partial<QueueItem>) => void
}) {
  const open = queue.filter(q => !q.dismissed)
  return (
    <aside className="bg-surface border-l border-rule overflow-y-auto">
      <LiveCallCard />
      <section className="p-6 border-b border-rule">
        <Heading title="Needs you" count={open.filter(q => !q.sent).length} />
        {open.length === 0 && (
          <p className="text-row text-ink-muted mt-3">
            {quakeAt ? 'Nothing needs you. 0 people waiting for a decision.' : 'Nothing needs you yet. Start the roll call with Quake: M6.8.'}
          </p>
        )}
        {open.length > 0 && <ul className="mt-3 flex flex-col gap-2">
          {open.map(q => (
            <li key={q.id} className={`rounded-[6px] p-4 ${q.sent ? 'border border-rule' : 'bg-trapped-tint'}`}>
              <div className="text-row font-semibold text-trapped"><span aria-hidden>{STATE.trapped.shape}</span> Trapped: {q.people} {q.people === 1 ? 'person' : 'people'}</div>
              <div className="text-row mt-1">{place(q.residentId)}</div>
              <div className="text-meta text-ink-muted tabular-nums">Simulated call, {q.at}</div>
              {q.sent ? <div className="text-row font-semibold mt-3">Rescue team sent {q.at}, approved by you</div> : (
                <div className="flex items-center gap-4 mt-3">
                  <button className="btn btn-primary" onClick={() => act(q.id, { sent: true })}>Send rescue team</button>
                  <button className="text-row underline underline-offset-4" onClick={() => act(q.id, { dismissed: true })}>Not now</button>
                </div>
              )}
            </li>
          ))}
        </ul>}
      </section>
      <ReunionCard />
      {placements}
      <section className="p-6">
        <Heading title="Calls" />
        {feed.length === 0 && <p className="text-row text-ink-muted mt-3">No calls yet. Each answered call appears here, newest first.</p>}
        {feed.length > 0 && <ul className="mt-3 divide-y divide-rule">
          {feed.map(f => (
            <li key={f.id} className="min-h-10 py-2 text-row grid grid-cols-[3rem_1fr_auto_auto] gap-x-3 items-center">
              <span className="text-meta text-ink-muted tabular-nums">{f.at}</span>
              <span className="truncate">{place(f.residentId)}</span>
              <span className="font-semibold flex items-center gap-1"><span style={{ color: STATE[f.state].hex }} aria-hidden>{STATE[f.state].shape}</span>{STATE[f.state].word}</span>
              <Tag>{f.source}</Tag>
            </li>
          ))}
        </ul>}
      </section>
    </aside>
  )
}
