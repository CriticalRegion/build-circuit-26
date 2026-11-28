import { useState } from 'react'
import type { ReunionCandidate } from '@contracts/types'
import { Heading } from '@/components/Heading'
import { fn, useReunions, type ReunionRow } from '@/lib/live'
import { residents, buildings } from '@/lib/rollcall'
import { STATE } from '@/lib/states'
import { supabase } from '@/lib/supabase'

const hhmm = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

// Fill in what the matcher left out from the fixtures, so the card never shows a bare id.
function describe(c: ReunionCandidate): ReunionCandidate {
  const r = residents.find(x => x.id === c.residentId)
  return {
    ...c,
    name: c.name || r?.name || c.residentId,
    flat: c.flat ?? r?.flat,
    buildingName: c.buildingName ?? buildings.find(b => b.id === r?.buildingId)?.name,
  }
}

export function ReunionCard() {
  const { reunions, messages } = useReunions()
  const [busy, setBusy] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  if (!supabase) return null // needs the live backend: the reunion tables live in Supabase

  const decide = async (row: ReunionRow, decision: 'confirm' | 'decline') => {
    setBusy(row.id); setErr(null)
    try { await fn('confirm_reunion', { reunionId: row.id, decision }) }
    catch (e) { setErr(`Could not save: ${e instanceof Error ? e.message : e}. Try again.`) }
    setBusy(null)
  }
  const pending = reunions.filter(r => r.status === 'pending')

  return (
    <section className="p-6 border-b border-rule">
      <Heading title="Reunion" count={pending.length} />
      {reunions.length === 0 && (
        <p className="text-row text-ink-muted mt-3">
          No relatives searching yet.{messages.length > 0 ? ` ${messages.length} family ${messages.length === 1 ? 'message' : 'messages'} waiting for a match.` : ' Messages that residents leave for family are held here until someone calls.'}
        </p>
      )}
      {err && <p className="text-row text-trapped mt-3" role="alert">{err}</p>}
      <ul className="mt-3 divide-y divide-rule">
        {reunions.map(row => {
          const cands = ((row.candidates as ReunionCandidate[] | null) ?? []).map(describe)
          const top = cands[0]
          const st = top?.latestStatus ? STATE[top.latestStatus] : null
          const msg = messages.find(m => m.resident_id === (top?.residentId ?? row.resident_id))
          return (
            <li key={row.id} className="py-3">
              <div className="text-row">
                <b>{row.relative_name || 'A relative'}</b> is looking for someone
                <span className="text-meta text-ink-muted"> · {hhmm(row.at)}</span>
              </div>
              {top ? (
                <div className="mt-2 border border-rule rounded-[6px] p-3">
                  <div className="text-row font-semibold">{top.name}</div>
                  <div className="text-row text-ink-muted">{[top.flat, top.buildingName].filter(Boolean).join(', ')}</div>
                  {st && <div className="text-row mt-1"><span aria-hidden>{st.shape}</span> Last status: <b>{st.word}</b></div>}
                  {(top.reasons?.length ?? 0) > 0 && (
                    <ul className="text-row mt-2">{top.reasons!.map(x => <li key={x}>✓ {x}</li>)}</ul>
                  )}
                  {msg && <p dir="auto" className="text-meta text-ink-muted mt-2 line-clamp-2">Left a message: {msg.message}</p>}
                  {cands.length > 1 && <p className="text-meta text-ink-muted mt-2">{cands.length - 1} other possible {cands.length === 2 ? 'match' : 'matches'}</p>}
                </div>
              ) : <p className="text-row text-ink-muted mt-2">No match found yet.</p>}
              {row.status === 'pending' ? (
                <div className="flex gap-3 mt-3">
                  <button className="btn btn-primary" disabled={busy === row.id || !top} onClick={() => decide(row, 'confirm')}>Confirm match</button>
                  <button className="btn btn-outline" disabled={busy === row.id} onClick={() => decide(row, 'decline')}>Not them</button>
                </div>
              ) : (
                <p className="text-row font-semibold mt-3">{row.status === 'confirmed' ? 'Confirmed' : 'Declined'}, {hhmm(row.at)}</p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
