import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Building, Resident, StatusState, SimEvent } from '@contracts/types'
import buildingsJson from '@contracts/fixtures/buildings.json'
import residentsJson from '@contracts/fixtures/residents.json'
import simJson from '@contracts/fixtures/sim.json'
import scenario from '@contracts/fixtures/scenario.json'

export const buildings = buildingsJson as Building[]
export const residents = residentsJson as Resident[]
const sim = simJson as SimEvent[]
const SPEED = 2 // FAKE: replayed sim calls play 2x so the roll call fits the demo

export type Shown = StatusState
export interface FeedRow { id: string; at: string; residentId: string; state: StatusState; source: 'Simulated' | 'Live' }
export interface QueueItem { id: string; residentId: string; people: number; at: string; sent: boolean; dismissed: boolean }

const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

// Local-first roll call: FAKE: statuses come from the sim fixture, not Supabase realtime.
// shortcut: single-user in-memory state, swap the setStatus calls for a supabase realtime
// subscription on `statuses` once the agent spike writes real rows.
export function useRollCall() {
  const [quakeAt, setQuakeAt] = useState<string | null>(null)
  const [status, setStatus] = useState<Record<string, Shown>>({})
  const [feed, setFeed] = useState<FeedRow[]>([])
  const [queue, setQueue] = useState<QueueItem[]>([])
  const timers = useRef<number[]>([])

  const apply = useCallback((e: SimEvent['status'], source: FeedRow['source']) => {
    const at = clock()
    setStatus(s => ({ ...s, [e.residentId]: e.state }))
    setFeed(f => [{ id: `${e.residentId}-${f.length}`, at, residentId: e.residentId, state: e.state, source }, ...f].slice(0, 6))
    if (e.state === 'trapped') {
      setQueue(q => q.some(x => x.residentId === e.residentId) ? q
        : [...q, { id: `q-${e.residentId}`, residentId: e.residentId, people: Math.max(1, e.trappedCount), at, sent: false, dismissed: false }])
    }
  }, [])

  const quake = useCallback(() => {
    setQuakeAt(clock())
    sim.forEach(ev => timers.current.push(window.setTimeout(() => apply(ev.status, 'Simulated'), (ev.t * 1000) / SPEED)))
  }, [apply])

  // Other code (the live agent call, t2b) reports a real status through this event.
  useEffect(() => {
    const h = (ev: Event) => apply((ev as CustomEvent<SimEvent['status']>).detail, 'Live')
    window.addEventListener('aftershock:status', h)
    return () => { window.removeEventListener('aftershock:status', h); timers.current.forEach(clearTimeout) }
  }, [apply])

  const counts = useMemo(() => {
    const c: Record<StatusState, number> = { safe: 0, injured: 0, trapped: 0, unreachable: 0, unknown: 0 }
    residents.forEach(r => { c[status[r.id] ?? 'unknown']++ })
    return c
  }, [status])

  const damaged = quakeAt ? new Set(scenario.damagedBuildingIds) : new Set<string>()
  const act = (id: string, patch: Partial<QueueItem>) => setQueue(q => q.map(x => x.id === id ? { ...x, ...patch } : x))
  return { quakeAt, status, feed, queue, counts, damaged, quake, act }
}
